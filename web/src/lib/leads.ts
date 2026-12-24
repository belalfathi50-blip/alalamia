import "server-only";
import { serviceLabel, type Quote } from "./quote-schema";

export type Lead = Quote & { ref: string; receivedAt: string };
type Channel = { name: string; send: (lead: Lead) => Promise<void> };

const TIMEOUT = 9000;

function toText(lead: Lead) {
  return [
    `طلب عرض سعر جديد: ${lead.ref}`,
    "",
    `الاسم: ${lead.name}`,
    `الهاتف: ${lead.phone}`,
    `البريد: ${lead.email || "لم يُذكر"}`,
    `الخدمة: ${serviceLabel(lead.service)}`,
    "",
    "التفاصيل:",
    lead.details,
    "",
    `وقت الاستلام: ${lead.receivedAt}`,
  ].join("\n");
}

function configuredChannels(): Channel[] {
  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL, LEAD_WEBHOOK_URL, LEAD_WEBHOOK_SECRET } = process.env;
  const channels: Channel[] = [];

  if (RESEND_API_KEY && LEAD_TO_EMAIL) {
    channels.push({
      name: "email",
      async send(lead) {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": lead.ref },
          body: JSON.stringify({
            from: LEAD_FROM_EMAIL || "Alalameya Website <onboarding@resend.dev>",
            to: LEAD_TO_EMAIL.split(",").map((e) => e.trim()),
            subject: `طلب عرض سعر: ${serviceLabel(lead.service)} (${lead.ref})`,
            text: toText(lead),
            ...(lead.email ? { reply_to: lead.email } : {}),
          }),
          signal: AbortSignal.timeout(TIMEOUT),
        });
        if (!res.ok) throw new Error(`resend responded ${res.status}`);
      },
    });
  }

  if (LEAD_WEBHOOK_URL) {
    channels.push({
      name: "webhook",
      async send(lead) {
        const res = await fetch(LEAD_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...lead, service: serviceLabel(lead.service), secret: LEAD_WEBHOOK_SECRET ?? "" }),
          signal: AbortSignal.timeout(TIMEOUT),
        });
        // Google Apps Script يرد بـ 200 حتى عند الخطأ، لذلك نشترط تأكيداً صريحاً
        const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
        if (!res.ok || body?.ok !== true) throw new Error(`webhook responded ${res.status} without confirmation`);
      },
    });
  }
  return channels;
}

/** يعيد delivered فقط إذا أكدت قناة واحدة على الأقل استلام الطلب */
export async function deliverLead(lead: Lead): Promise<"delivered" | "not_configured" | "failed"> {
  const channels = configuredChannels();
  if (!channels.length) return "not_configured";
  const results = await Promise.allSettled(channels.map((c) => c.send(lead)));
  results.forEach((r, i) => {
    if (r.status === "rejected") {
      // بدون بيانات العميل في السجل
      console.error(JSON.stringify({ event: "lead_delivery_failed", channel: channels[i]?.name, ref: lead.ref, error: String(r.reason) }));
    }
  });
  return results.some((r) => r.status === "fulfilled") ? "delivered" : "failed";
}
