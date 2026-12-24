// يستقبل طلبات عرض السعر في Google Sheets ويرسل تنبيهاً على البريد.
// 1) افتح جدول Google جديد ← Extensions ← Apps Script والصق هذا الملف.
// 2) غيّر SECRET إلى كلمة سر طويلة، وضع نفسها في LEAD_WEBHOOK_SECRET على Vercel.
// 3) Deploy ← New deployment ← Web app ← Execute as: Me ← Who has access: Anyone.
// 4) انسخ رابط الـ Web app وضعه في LEAD_WEBHOOK_URL على Vercel ثم أعد النشر.

const SECRET = "CHANGE_ME";

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (SECRET === "CHANGE_ME" || d.secret !== SECRET) return json({ ok: false });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(["رقم الطلب", "الوقت", "الاسم", "الهاتف", "البريد", "الخدمة", "التفاصيل"]);
    // علامة ' تحفظ الصفر في أول الهاتف وتمنع تنفيذ أي معادلة داخل النص
    const row = [d.ref, d.receivedAt, d.name, d.phone, d.email, d.service, d.details].map((v) => "'" + String(v || ""));
    sheet.appendRow(row);
    SpreadsheetApp.flush();

    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "طلب عرض سعر: " + d.name + " (" + d.ref + ")",
        [d.name, d.phone, d.email, d.service, "", d.details].join("\n"));
    } catch (mailError) { console.error(mailError); }

    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false });
  }
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
