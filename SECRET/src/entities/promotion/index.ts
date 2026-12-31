// Модель
export {
  discountTypeSchema,
  type Promotion,
  type PromotionInput,
  type PromotionListItem,
} from "./model/schemas";
export { DISCOUNT_TYPES, PROMOTION_PHASES } from "./model/promotion.config";
export { discountLabel } from "./model/discount-label";
export { periodLabel } from "./model/period-label";

// Тексты на трёх языках
export { promotionDictionary } from "./dictionary/promotion.dictionary";

// API
export * from "./api";
