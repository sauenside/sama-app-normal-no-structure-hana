import type { Locale } from "@/shared/config/locale";

// 12000 → «12 000», неразрывный пробел. Не Intl: у сервера и браузера он может поставить разные пробелы,
// и React посчитает, что страница разошлась
export const groupDigits = (value: number) => String(value).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

// 4.5 → «4,5», на английском «4.5»
export const formatNumber = (value: number, locale: Locale) => {
  const [whole, fraction] = String(value).split(".");
  const separator = locale === "en" ? "." : ",";
  return [groupDigits(Number(whole)), fraction].filter(Boolean).join(separator);
};
