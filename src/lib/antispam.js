/**
 * Anti-spam for the public forms.
 *
 * Four cheap, independent layers rather than one captcha, because a captcha on
 * a restaurant contact form costs real bookings:
 *
 *   1. Honeypot: a hidden `company` field; a human never fills it.
 *   2. Time trap: a form submitted in under three seconds was not typed.
 *   3. Rate limit: per IP, in memory, so one source cannot flood the inbox.
 *   4. Heuristics: link count, known spam shapes, non-Latin bodies.
 *
 * An optional fifth layer, Cloudflare Turnstile, switches itself on as soon as
 * `TURNSTILE_SECRET_KEY` is present, so it can be added later without touching
 * any of this.
 */

const MIN_ELAPSED_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

/**
 * In-memory bucket. Good enough for a single-restaurant site: it survives a
 * burst from one bot, and resets on deploy. Swap for Redis/Upstash if the site
 * ever runs on more than one instance.
 */
const hits = new Map();

function sweep(now) {
  for (const [key, times] of hits) {
    const kept = times.filter((time) => now - time < WINDOW_MS);
    if (kept.length === 0) hits.delete(key);
    else hits.set(key, kept);
  }
}

export function rateLimit(ip, { max = MAX_PER_WINDOW } = {}) {
  const now = Date.now();
  if (hits.size > 500) sweep(now);

  const times = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= max) {
    return { ok: false, retryAfter: Math.ceil((WINDOW_MS - (now - times[0])) / 1000) };
  }

  times.push(now);
  hits.set(ip, times);
  return { ok: true };
}

export function clientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? request.headers.get("cf-connecting-ip") ?? "unknown";
}

export const isEmail = (value) =>
  typeof value === "string" &&
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) &&
  value.length <= 254;

// Cyrillic (U+0400..U+04FF) and CJK (U+4E00..U+9FFF). Built from a string so
// the escapes survive tooling that would otherwise inline the characters.
const NON_LATIN = new RegExp("[\\u0400-\\u04FF\\u4E00-\\u9FFF]");
const SPAM_WORDS = /\b(seo|backlink|crypto|casino|viagra|loan offer|rank your site|guest post)\b/i;

/** Returns a reason string when the payload smells like spam, else `null`. */
export function spamReason({ honeypot, elapsed, message = "", name = "", email = "" }) {
  if (honeypot) return "honeypot";
  if (typeof elapsed === "number" && elapsed >= 0 && elapsed < MIN_ELAPSED_MS) return "too_fast";

  const body = `${name} ${message}`;

  // More than two links in a message to a restaurant is link-spam, not a guest.
  const links = (body.match(/https?:\/\/|www\.|\[url/gi) ?? []).length;
  if (links > 2) return "links";

  if (NON_LATIN.test(body) && body.length > 80) return "script_mismatch";
  if (SPAM_WORDS.test(body)) return "keywords";

  // A body that is one long unbroken token is machine-generated.
  if (/\S{80,}/.test(message)) return "unbroken";

  // A throwaway TLD is not suspicious on its own, only alongside a link.
  if (email && links > 0 && /\.(ru|cn|top|xyz|click)$/i.test(email.split("@")[1] ?? "")) {
    return "tld_and_links";
  }

  return null;
}

/**
 * Cloudflare Turnstile. A no-op unless `TURNSTILE_SECRET_KEY` is set, so the
 * forms work out of the box and get stronger the moment a key is added.
 */
export async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false, reason: "missing_token" };

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
    });
    const data = await response.json();
    return data.success ? { ok: true } : { ok: false, reason: "turnstile_failed" };
  } catch {
    // Never let an outage at Cloudflare block a real guest.
    return { ok: true, degraded: true };
  }
}

// Control characters that have no business in a form field.
const CONTROL_CHARS = new RegExp("[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F]", "g");

/** Trims, caps length and strips control characters from a free-text field. */
export function clean(value, max = 2000) {
  return String(value ?? "")
    .replace(CONTROL_CHARS, "")
    .trim()
    .slice(0, max);
}
