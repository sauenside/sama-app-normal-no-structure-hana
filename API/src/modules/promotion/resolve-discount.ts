import { DiscountType, type Promotion } from "@/shared/database";
import { PromotionError } from "./promotion.errors";

type Discount = Pick<Promotion, "discountType" | "discountValue">;

const PERCENT_MAX = 100;

// Без скидки значение обнуляется, у скидки оно обязательно, процент не больше 100
export const resolveDiscount = ({ discountType, discountValue }: Discount): Discount => {
  if (discountType === DiscountType.NONE) return { discountType, discountValue: null };
  if (discountValue === null) throw PromotionError.discountRequired(discountType);
  if (discountType === DiscountType.PERCENT && discountValue > PERCENT_MAX) {
    throw PromotionError.percentTooBig(PERCENT_MAX);
  }
  return { discountType, discountValue };
};
