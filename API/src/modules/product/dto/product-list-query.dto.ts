import type { z } from "zod";
import { idSchema } from "@/shared/dto";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

const PRODUCT_SORT_FIELDS = ["position", "name", "price", "createdAt", "updatedAt"] as const;

export type ProductSortField = (typeof PRODUCT_SORT_FIELDS)[number];

const productListQuerySchema = cursorQuerySchema.extend({
  search: searchSchema,
  ...localeQuerySchema.shape,
  ...sortQueryShape(PRODUCT_SORT_FIELDS, "position"),
  // Вместе с продуктами подкатегорий
  categoryId: idSchema.optional(),
  isActive: booleanFlagSchema.optional(),
  isEnabled: booleanFlagSchema.optional(),
});

export type ProductListQuery = z.infer<typeof productListQuerySchema>;

export class ProductListQueryDto extends createZodDto(productListQuerySchema) {}
