import type { Currency } from "@/shared/config/currency";
import type { Dictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { fillText, formatDateTime, formatMoney } from "@/shared/lib/formatters";
import type { Promotion } from "./promotion.schema";

// «−15 %» или «−500 ₸», null — просто объявление
export const discountLabel = ({ discountType, discountValue }: Promotion, { units }: Dictionary, currency: Currency) => {
  if (discountType === "NONE") return null;
  return `−${discountType === "PERCENT" ? `${discountValue} ${units.PERCENT}` : formatMoney(discountValue, currency)}`;
};

// Условия, каждое отдельной строкой: «акция приостановлена», «до 31 декабря 2026, 18:00»
export const termsLabels = (promotion: Promotion, dictionary: Dictionary, locale: Locale, timeZone: string) =>
  [
    !promotion.isActive && dictionary.promotionPaused,
    promotion.endsAt && fillText(dictionary.activeUntil, { date: formatDateTime(promotion.endsAt, locale, timeZone) }),
  ].filter((label) => typeof label === "string");
