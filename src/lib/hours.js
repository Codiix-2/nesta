import { site } from "./site";

/**
 * Renders the opening hours as the restaurant actually states them: grouped
 * day ranges rather than seven lines, e.g. "dinsdag t.e.m. vrijdag".
 */
function dayRange(days, dict) {
  const sorted = [...days].sort((a, b) => a - b);
  const contiguous = sorted.every((day, i) => i === 0 || day === sorted[i - 1] + 1);
  const label = (day) => dict.days[String(day)];

  if (sorted.length === 1) return label(sorted[0]);
  if (contiguous) return `${label(sorted[0])} ${dict.days.to} ${label(sorted.at(-1))}`;
  return sorted.map(label).join(", ");
}

export function openingHours(dict) {
  return site.hours.map((slot) => ({
    key: slot.key,
    label: dict.hours[slot.key],
    days: dayRange(slot.days, dict),
    time: `${slot.opens} – ${slot.closes}`,
  }));
}

/** `Tu-Fr 12:00-14:00` style strings for schema.org `openingHours`. */
export function openingHoursSchema() {
  const names = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  return site.hours.flatMap((slot) =>
    slot.days.map((day) => `${names[day - 1]} ${slot.opens}-${slot.closes}`),
  );
}

export function openingHoursSpecification() {
  const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return site.hours.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.days.map((day) => names[day - 1]),
    opens: slot.opens,
    closes: slot.closes,
  }));
}
