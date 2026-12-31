import { LOCALE_TAG, type Locale } from "@/shared/config/locale";

type Part = Intl.DateTimeFormatPartTypes;

// Один порядок на всех языках: день, месяц, год. Собираем из частей: готовая строка добавляет «г.» и меняет порядок слов. Только для серверных компонентов:
// у браузера и сервера могут быть разные названия месяцев
export const formatDate = (value: string, locale: Locale, timeZone: string) => {
  const parts = new Intl.DateTimeFormat(LOCALE_TAG[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).formatToParts(new Date(value));
  const pick = (type: Part) => parts.find((part) => part.type === type)?.value ?? "";

  return `${pick("day")} ${pick("month")} ${pick("year")}`;
};

// «31 декабря 2026, 18:00»
export const formatDateTime = (value: string, locale: Locale, timeZone: string) => {
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
  return `${formatDate(value, locale, timeZone)}, ${time.format(new Date(value))}`;
};
