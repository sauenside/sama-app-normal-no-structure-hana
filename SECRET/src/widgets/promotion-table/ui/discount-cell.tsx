import { discountLabel, type PromotionListItem } from "@/entities/promotion";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useCurrency, useLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";

export const DiscountCell = ({ promotion }: { promotion: PromotionListItem }) =>
  formatText(discountLabel(promotion, useLocale(), useCurrency()), TEXT_CASE.label);
