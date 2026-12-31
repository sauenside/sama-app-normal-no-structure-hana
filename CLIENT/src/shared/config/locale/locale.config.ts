// Все языки, которые знает сайт. Какие включены и какой открывается первым, решает админ в настройках
export const LOCALES = ["kk", "ru", "en"] as const;

export type Locale = (typeof LOCALES)[number];

// Пока настройки не дошли и язык по умолчанию неизвестен
export const FALLBACK_LOCALE: Locale = "ru";

export const isLocale = (value: string): value is Locale => LOCALES.some((locale) => locale === value);

// Название языка на нём самом
export const LOCALE_LABEL: Record<Locale, string> = {
  kk: "қазақша",
  ru: "русский",
  en: "english",
};

// Язык со страной: для дат и превью ссылок. Английский британский: день перед месяцем, как у остальных
export const LOCALE_TAG: Record<Locale, string> = { kk: "kk-KZ", ru: "ru-RU", en: "en-GB" };
