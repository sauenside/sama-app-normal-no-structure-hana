import type { Locale } from "@/shared/config/locale";
import { fillText, formatDateTime } from "@/shared/lib/formatters";
import { promotionDictionary } from "../dictionary/promotion.dictionary";
import type { Promotion } from "./schemas";

// Ближайшая важная дата: у будущей акции — начало, у текущей — конец, у завершённой — когда закончилась
export const periodLabel = (
  { phase, startsAt, endsAt }: Pick<Promotion, "phase" | "startsAt" | "endsAt">,
  locale: Locale,
) => {
  const { from, until, withoutEnd } = promotionDictionary[locale];
  if (phase === "scheduled" && startsAt) return fillText(from, { date: formatDateTime(startsAt, locale) });
  if (!endsAt) return withoutEnd;
  const date = formatDateTime(endsAt, locale);
  return phase === "ended" ? date : fillText(until, { date });
};
