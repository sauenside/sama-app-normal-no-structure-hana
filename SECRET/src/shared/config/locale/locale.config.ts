// Языки каталога: один список и один порядок на всё
export const LOCALES = ["kk", "ru", "en"] as const;

export type Locale = (typeof LOCALES)[number];

// Название языка на нём самом
export const LOCALE_LABEL: Record<Locale, string> = {
  kk: "қазақша",
  ru: "русский",
  en: "english",
};
