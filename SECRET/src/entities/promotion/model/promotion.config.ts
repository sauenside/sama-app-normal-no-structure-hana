import { promotionPhaseSchema, type DiscountType } from "./schemas";

// Порядок в форме и фильтре
export const DISCOUNT_TYPES: DiscountType[] = ["PERCENT", "AMOUNT", "NONE"];

export const PROMOTION_PHASES = promotionPhaseSchema.options;
