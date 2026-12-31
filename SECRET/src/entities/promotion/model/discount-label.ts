import type { Currency } from "@/shared/config/currency";
import type { Locale } from "@/shared/config/locale";
import { formatMoney } from "@/shared/lib/formatters";
import { promotionDictionary } from "../dictionary/promotion.dictionary";
import type { Promotion } from "./schemas";

// Скидка одной строкой: «10%», «500 ₸», «без скидки»
export const discountLabel = (
  { discountType, discountValue }: Pick<Promotion, "discountType" | "discountValue">,
  locale: Locale,
  currency: Currency,
) => {
  if (discountType === "NONE" || discountValue === null) return promotionDictionary[locale].discountTypes.NONE;
  return discountType === "PERCENT" ? `${discountValue}%` : formatMoney(discountValue, currency);
};
