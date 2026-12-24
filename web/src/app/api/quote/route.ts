import { randomInt } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { deliverLead } from "@/lib/leads";
import { quoteRequestSchema, type QuoteResponse } from "@/lib/quote-schema";
import { isRateLimited } from "@/lib/rate-limit";

const MAX_BODY = 16_000;
const MIN_FILL_MS = 2500;
const REF_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

const reply = (body: QuoteResponse, status: number, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

function isSameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return reply({ ok: false, code: "spam" }, 403);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (await isRateLimited(ip)) return reply({ ok: false, code: "rate_limited" }, 429, { "Retry-After": "600" });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return reply({ ok: false, code: "invalid" }, 413);

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply({ ok: false, code: "invalid" }, 400);
  }

  const parsed = quoteRequestSchema.safeParse(json);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] ??= issue.message;
    return reply({ ok: false, code: "invalid", fields }, 422);
  }

  const { company_website, elapsed, ...quote } = parsed.data;
  if (company_website || elapsed < MIN_FILL_MS) return reply({ ok: false, code: "spam" }, 400);

  const ref = `AL-${Array.from({ length: 6 }, () => REF_ALPHABET[randomInt(REF_ALPHABET.length)]).join("")}`;
  const receivedAt = new Date().toLocaleString("ar-EG-u-nu-latn", { timeZone: "Africa/Cairo" });

  const result = await deliverLead({ ...quote, ref, receivedAt });
  if (result === "not_configured") {
    console.error(JSON.stringify({ event: "lead_channel_not_configured" }));
    return reply({ ok: false, code: "not_configured" }, 503);
  }
  if (result === "failed") return reply({ ok: false, code: "delivery_failed" }, 502);
  return reply({ ok: true, ref }, 201);
}
