import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";

const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

// «31 дек 2026». Один порядок на всех языках: день, месяц, год
export const formatDate = (iso: string, locale: Locale) => {
  const date = new Date(iso);
  return `${date.getDate()} ${commonDictionary[locale].months[date.getMonth()]} ${date.getFullYear()}`;
};

// Который час сейчас в этом поясе: «23:59»
export const formatZoneTime = (timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" }).format(new Date());

// «31 дек 2026, 23:59»
export const formatDateTime = (iso: string, locale: Locale) =>
  `${formatDate(iso, locale)}, ${timeFormat.format(new Date(iso))}`;
