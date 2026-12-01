import { defaultLocale, isLocale } from "./config";

const dictionaries = {
  nl: () => import("./dictionaries/nl.json").then((m) => m.default),
  fr: () => import("./dictionaries/fr.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
};

export async function getDictionary(locale) {
  const load = dictionaries[isLocale(locale) ? locale : defaultLocale];
  return load();
}

/**
 * Reads a nested key such as `nav.reserve` out of a dictionary.
 * Returns the key itself when missing, so a gap in a translation shows up as
 * visible text rather than as an empty element.
 */
export function t(dict, keyPath, vars) {
  const value = keyPath.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), dict);
  if (typeof value !== "string") return value ?? keyPath;
  if (!vars) return value;
  return value.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? `{${name}}`);
}

/** `/menu` -> `/fr/menu`. Paths are locale-prefixed across the board. */
export function localePath(locale, path = "/") {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export { locales, defaultLocale, localeNames, localeShort, localeTags, isLocale } from "./config";
