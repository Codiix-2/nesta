export const locales = ["nl", "fr", "en"];
export const defaultLocale = "nl";

export const localeNames = {
  nl: "Nederlands",
  fr: "Français",
  en: "English",
};

/** Short label for the language switcher. */
export const localeShort = { nl: "NL", fr: "FR", en: "EN" };

/** BCP-47 tags for <html lang> and hreflang. */
export const localeTags = { nl: "nl-BE", fr: "fr-BE", en: "en" };

export const isLocale = (value) => locales.includes(value);
