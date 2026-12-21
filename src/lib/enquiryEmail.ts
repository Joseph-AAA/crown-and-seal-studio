import { languages, packages, studio } from "@/data/studio";

export type Enquiry = {
  names: string;
  weddingDate: string;
  package: string;
  languages: string[];
  phone: string;
  message: string;
  referral: string;
};

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** wa.me needs the country code without "+": Malaysian 012… → 6012…, Myanmar mobile 09… → 959…, and 00… → …. */
function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) return digits.slice(2);
  if (/^09\d{7,9}$/.test(digits)) return `95${digits.slice(1)}`;
  return digits.startsWith("0") ? `6${digits}` : digits;
}

/**
 * Emails the studio about a new enquiry (Resend). Returns whether it was accepted.
 * Never throws: an email problem must not look like a failed form to the customer.
 * Needs RESEND_API_KEY and ENQUIRY_EMAIL (who receives it); without them it is skipped.
 */
export async function emailEnquiry(e: Enquiry, saved: boolean): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_EMAIL;
  if (!key || !to) {
    console.warn("[enquiry] RESEND_API_KEY / ENQUIRY_EMAIL not set; no email sent.");
    return false;
  }

  const pkg = packages.find((p) => p.id === e.package)?.name ?? "Not sure yet";
  const names = e.names.replace(/\s+/g, " ");
  const rows: [string, string][] = [
    ["Names", names],
    ["Phone", e.phone],
    ["Wedding date", e.weddingDate || "Not given"],
    ["Package", pkg],
    ["Languages", languages.filter((l) => e.languages.includes(l.code)).map((l) => l.label).join(", ") || "Not given"],
    ["Referral code", e.referral || "None"],
    ["Message", e.message || "None"],
  ];
  const greeting = `Hi ${names}, this is ${studio.name}. Thank you for your enquiry!`;
  const reply = `https://wa.me/${whatsappNumber(e.phone)}?text=${encodeURIComponent(greeting)}`;
  const warning = saved ? "" : "This enquiry could NOT be saved in Supabase. This email is the only copy, so please keep it.";

  const html = `<div style="max-width:560px;margin:0 auto;padding:24px;font-family:Arial,sans-serif;color:#3d2620;background:#fdf8f3">
<h1 style="margin:0 0 16px;font-size:20px;color:#4a1e26">New enquiry</h1>
${warning ? `<p style="padding:12px;background:#fbe6e6;color:#8a1f2b">${warning}</p>` : ""}
<table style="width:100%;border-collapse:collapse;font-size:15px">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #efdfcd;color:#6e554b;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:10px 0;border-bottom:1px solid #efdfcd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:24px 0 0"><a href="${escapeHtml(reply)}" style="display:inline-block;padding:12px 22px;border-radius:99px;background:#1b8c4b;color:#fff;text-decoration:none;font-weight:bold">Reply on WhatsApp</a></p>
</div>`;
  const plain = [warning, ...rows.map(([label, value]) => `${label}: ${value}`), `Reply on WhatsApp: ${reply}`].filter(Boolean).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `${studio.name} <enquiry@crownandsealstudio.com>`,
        to: [to],
        subject: `New enquiry: ${names} (${pkg})`,
        html,
        text: plain,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) console.error("[enquiry] email failed:", res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (err) {
    console.error("[enquiry] email failed:", err instanceof Error ? err.message : "unknown error");
    return false;
  }
}
