import { z } from "zod";
import { DiscountType } from "@/shared/database";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";
import { PROMOTION_PHASES } from "../promotion.phase";

const PROMOTION_SORT_FIELDS = ["position", "name", "startsAt", "createdAt", "updatedAt"] as const;

export type PromotionSortField = (typeof PROMOTION_SORT_FIELDS)[number];

const promotionListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...localeQuerySchema.shape,
  ...sortQueryShape(PROMOTION_SORT_FIELDS, "position"),
  isActive: booleanFlagSchema.optional(),
  isEnabled: booleanFlagSchema.optional(),
  phase: z.enum(PROMOTION_PHASES).optional(),
  discountType: z.enum(DiscountType).optional(),
});

export type PromotionListQuery = z.infer<typeof promotionListQuerySchema>;

export class PromotionListQueryDto extends createZodDto(promotionListQuerySchema) {}
