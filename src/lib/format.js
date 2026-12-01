import { localeTags } from "@/i18n/config";

/** `72` -> `€ 72`, `41.62` -> `€ 41,62`. Whole euros drop the cents. */
export function price(value, locale) {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return new Intl.NumberFormat(localeTags[locale] ?? "nl-BE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(value);
}

/** `2026-11-18` -> `18 november 2026`. */
export function longDate(iso, locale) {
  if (!iso) return "";
  return new Intl.DateTimeFormat(localeTags[locale] ?? "nl-BE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Brussels",
  }).format(new Date(`${iso}T12:00:00Z`));
}

/** Picks the right language out of a `{ nl, fr, en }` block. */
export function pick(value, locale) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[locale] ?? value.nl ?? "";
}
