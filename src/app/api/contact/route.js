import { NextResponse } from "next/server";
import { clean, clientIp, isEmail, rateLimit, spamReason, verifyTurnstile } from "@/lib/antispam";
import { esc, fieldsTable, sendMail } from "@/lib/mail";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUBJECTS = ["reservation", "event", "boutique", "job", "other"];

const SUBJECT_LABEL = {
  reservation: "Reservatie",
  event: "Evenement / groep",
  boutique: "Boutique",
  job: "Sollicitatie",
  other: "Algemene vraag",
};

/**
 * Contact form endpoint.
 *
 * Validation happens here as well as in the browser, the client-side checks
 * exist to be helpful, these exist to be trusted. A submission that trips a
 * spam trap is answered with 200 and silently dropped: telling a bot why it
 * failed only helps it try again.
 */
export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
  }

  const ip = clientIp(request);

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 254);
  const phone = clean(payload.phone, 40);
  const message = clean(payload.message, 4000);
  const date = clean(payload.date, 30);
  const guests = clean(payload.guests, 10);
  const locale = ["nl", "fr", "en"].includes(payload.locale) ? payload.locale : "nl";
  const subject = SUBJECTS.includes(payload.subject) ? payload.subject : "other";

  // 1. Shape.
  if (!name || !isEmail(email) || message.length < 10 || payload.consent !== true) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 422 });
  }

  // 2. Spam traps. Answer 200 so the bot learns nothing.
  const reason = spamReason({
    honeypot: clean(payload.company, 100),
    elapsed: Number(payload.elapsed),
    message,
    name,
    email,
  });
  if (reason) {
    console.info("[contact] dropped:", reason, { ip });
    return NextResponse.json({ ok: true, dropped: true });
  }

  // 3. Turnstile, if configured.
  const turnstile = await verifyTurnstile(payload.turnstileToken, ip);
  if (!turnstile.ok) {
    return NextResponse.json({ ok: false, reason: "spam" }, { status: 403 });
  }

  // 4. Rate limit.
  const limit = rateLimit(ip);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, reason: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const label = SUBJECT_LABEL[subject];
  const rows = [
    { label: "Naam", value: name },
    { label: "E-mail", value: email },
    { label: "Telefoon", value: phone },
    { label: "Onderwerp", value: label },
    { label: "Datum", value: date },
    { label: "Personen", value: guests },
    { label: "Taal", value: locale.toUpperCase() },
    { label: "Bericht", value: message },
  ];

  const html = `
    <div style="background:#f3f1ed;padding:32px 16px">
      <div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #dbcdc4">
        <div style="background:#232120;padding:24px 28px">
          <p style="margin:0;color:#b19955;font:700 11px/1 Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase">${esc(site.name)} website</p>
          <h1 style="margin:10px 0 0;color:#fff;font:400 24px/1.2 Georgia,serif">${esc(label)}</h1>
        </div>
        <div style="padding:28px">
          ${fieldsTable(rows)}
        </div>
        <div style="border-top:1px solid #dbcdc4;padding:16px 28px">
          <a href="mailto:${esc(email)}" style="color:#917c42;font:700 12px/1 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none">Antwoord ${esc(name)}</a>
        </div>
      </div>
    </div>`;

  const text = rows
    .filter((row) => row.value)
    .map((row) => `${row.label}: ${row.value}`)
    .join("\n");

  try {
    await sendMail({
      subject: `[${site.name}] ${label}, ${name}`,
      html,
      text,
      replyTo: email,
    });
  } catch (error) {
    console.error("[contact] send failed:", error.message);
    return NextResponse.json({ ok: false, reason: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
