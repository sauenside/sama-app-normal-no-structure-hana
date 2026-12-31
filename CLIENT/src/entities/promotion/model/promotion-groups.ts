import type { Promotion } from "./promotion.schema";

const DISCOUNT_TYPES = ["NONE", "PERCENT", "AMOUNT"] as const;

// Акции по типам скидки, пустые типы не показываем. Приостановленные в конце своего раздела.
// tone — номер цвета по общему списку: на странице самой акции он такой же
export const toPromotionGroups = (promotions: Promotion[]) =>
  DISCOUNT_TYPES.map((type) => ({
    type,
    items: promotions
      .map((promotion, tone) => ({ promotion, tone }))
      .filter(({ promotion }) => promotion.discountType === type)
      .sort((first, second) => Number(second.promotion.isActive) - Number(first.promotion.isActive)),
  })).filter(({ items }) => items.length > 0);
