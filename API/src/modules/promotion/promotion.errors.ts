import type { DiscountType } from "@/shared/database";
import { AppError, toIdFields } from "@/shared/errors";

export const PromotionError = {
  notFound: (ids?: string[]) =>
    AppError.notFound("promotion not found", "PROMOTION_NOT_FOUND", ids && toIdFields(ids, "not found")),

  productNotFound: () => AppError.validation({ productIds: "product not found" }),

  slugTaken: () => AppError.conflict("slug already taken", "PROMOTION_SLUG_TAKEN", { slug: "already taken" }),

  discountRequired: (discountType: DiscountType) =>
    AppError.validation({ discountValue: `required for discount type: "${discountType}"` }),

  percentTooBig: (maximum: number) => AppError.validation({ discountValue: `must be at most: ${maximum}` }),

  endsBeforeStart: () => AppError.validation({ endsAt: "must be later than: startsAt" }),
};
