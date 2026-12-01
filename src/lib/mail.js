/**
 * Outbound mail.
 *
 * Uses Resend when `RESEND_API_KEY` is set, and otherwise logs the message and
 * reports success, so the forms are fully testable in development without a
 * mail provider, and swapping provider means editing this file only.
 *
 * Env:
 *   RESEND_API_KEY    provider key
 *   MAIL_FROM         verified sender, e.g. "NESTA <website@nesta.style>"
 *   MAIL_TO           where form submissions land (defaults to info@nesta.style)
 */
import { site } from "./site";

const ENDPOINT = "https://api.resend.com/emails";

export async function sendMail({ subject, html, text, replyTo, to }) {
  const key = process.env.RESEND_API_KEY;
  const bareDomain = new URL(site.url).hostname.replace(/^www\./, "");
  const from = process.env.MAIL_FROM ?? `${site.name} <website@${bareDomain}>`;
  const recipient = to ?? process.env.MAIL_TO ?? site.email;

  if (!key) {
    console.info("[mail] no RESEND_API_KEY, message not sent:", { subject, to: recipient, text });
    return { ok: true, delivered: false };
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [recipient],
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Mail provider responded ${response.status}: ${detail.slice(0, 300)}`);
  }

  return { ok: true, delivered: true };
}

/** Minimal HTML escaping for values interpolated into an email body. */
export const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Wraps form fields in the plain, legible layout the restaurant reads daily. */
export function fieldsTable(rows) {
  const cells = rows
    .filter((row) => row.value)
    .map(
      (row) =>
        `<tr>
          <td style="padding:8px 16px 8px 0;color:#575352;font:700 11px/1.4 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;vertical-align:top;white-space:nowrap">${esc(row.label)}</td>
          <td style="padding:8px 0;color:#232120;font:400 15px/1.6 Arial,sans-serif;vertical-align:top">${esc(row.value).replace(/\n/g, "<br>")}</td>
        </tr>`,
    )
    .join("");

  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">${cells}</table>`;
}
