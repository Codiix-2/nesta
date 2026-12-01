import { NextResponse } from "next/server";
import { clean, clientIp, isEmail, rateLimit, spamReason } from "@/lib/antispam";
import { esc, sendMail } from "@/lib/mail";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Newsletter sign-up.
 *
 * Writes to Mailchimp when it is configured, and otherwise notifies the
 * restaurant by email so no sign-up is ever lost while the list is being set
 * up. `status: "pending"` makes Mailchimp send its own confirmation mail, which
 * is what keeps the list GDPR-clean (double opt-in) without us sending anything.
 *
 * Env:
 *   MAILCHIMP_API_KEY     key ending in `-usX`, the suffix is the datacentre
 *   MAILCHIMP_LIST_ID     audience id
 */
async function subscribeToMailchimp({ email, name, locale }) {
  const key = process.env.MAILCHIMP_API_KEY;
  const listId = process.env.MAILCHIMP_LIST_ID;
  if (!key || !listId) return { configured: false };

  const datacentre = key.split("-")[1];
  if (!datacentre) throw new Error("MAILCHIMP_API_KEY is missing its datacentre suffix");

  const response = await fetch(
    `https://${datacentre}.api.mailchimp.com/3.0/lists/${listId}/members`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`anystring:${key}`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_address: email,
        status: "pending", // double opt-in
        language: locale,
        merge_fields: name ? { FNAME: name } : {},
        tags: ["website"],
      }),
    },
  );

  if (response.ok) return { configured: true, ok: true };

  const data = await response.json().catch(() => ({}));
  if (response.status === 400 && data.title === "Member Exists") {
    return { configured: true, ok: false, reason: "duplicate" };
  }
  throw new Error(`Mailchimp responded ${response.status}: ${data.detail ?? ""}`);
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
  }

  const ip = clientIp(request);
  const email = clean(payload.email, 254).toLowerCase();
  const name = clean(payload.name, 120);
  const locale = ["nl", "fr", "en"].includes(payload.locale) ? payload.locale : "nl";

  if (!isEmail(email)) {
    return NextResponse.json({ ok: false, reason: "invalid_email" }, { status: 422 });
  }

  const reason = spamReason({
    honeypot: clean(payload.company, 100),
    elapsed: Number(payload.elapsed),
    name,
    email,
  });
  if (reason) {
    console.info("[newsletter] dropped:", reason, { ip });
    return NextResponse.json({ ok: true, dropped: true });
  }

  const limit = rateLimit(`nl:${ip}`, { max: 5 });
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, reason: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  try {
    const result = await subscribeToMailchimp({ email, name, locale });

    if (result.configured && result.reason === "duplicate") {
      return NextResponse.json({ ok: false, reason: "duplicate" }, { status: 409 });
    }

    // No list configured yet: make sure the sign-up still reaches someone.
    if (!result.configured) {
      await sendMail({
        subject: `[${site.name}] Nieuwsbriefinschrijving, ${email}`,
        html: `<p style="font:400 15px/1.6 Arial,sans-serif;color:#232120">
                 Nieuwe inschrijving via de website.<br><br>
                 <strong>E-mail:</strong> ${esc(email)}<br>
                 <strong>Naam:</strong> ${esc(name) || "-"}<br>
                 <strong>Taal:</strong> ${esc(locale.toUpperCase())}
               </p>`,
        text: `Nieuwe nieuwsbriefinschrijving\nE-mail: ${email}\nNaam: ${name || "-"}\nTaal: ${locale.toUpperCase()}`,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[newsletter] failed:", error.message);
    return NextResponse.json({ ok: false, reason: "failed" }, { status: 502 });
  }
}
