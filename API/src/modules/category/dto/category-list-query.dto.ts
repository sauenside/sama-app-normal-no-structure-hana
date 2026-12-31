import { z } from "zod";
import { MediaType } from "@/shared/database";
import { idSchema } from "@/shared/dto";
import { localeQuerySchema } from "@/shared/i18n";
import { cursorQuerySchema, sortQueryShape } from "@/shared/pagination";
import { booleanFlagSchema, createZodDto, searchSchema } from "@/shared/zod";

const CATEGORY_SORT_FIELDS = ["position", "name", "products", "createdAt", "updatedAt"] as const;

export type CategorySortField = (typeof CATEGORY_SORT_FIELDS)[number];

// tree — разделы порциями вместе с подкатегориями; flat — все подходящие категории подряд, у каждой её родитель
const CATEGORY_VIEWS = ["tree", "flat"] as const;

const categoryListQuerySchema = cursorQuerySchema.extend({
  view: z.enum(CATEGORY_VIEWS).default("tree"),
  search: searchSchema,
  ...localeQuerySchema.shape,
  ...sortQueryShape(CATEGORY_SORT_FIELDS, "position"),
  // root — только разделы; id раздела — только его подкатегории (в tree — только этот раздел)
  parentId: z.union([z.literal("root"), idSchema]).optional(),
  isActive: booleanFlagSchema.optional(),
  isEnabled: booleanFlagSchema.optional(),
  mediaType: z.enum(MediaType).optional(),
  // Есть ли продукты в самой категории или в её подкатегориях
  hasProducts: booleanFlagSchema.optional(),
});

export type CategoryListQuery = z.infer<typeof categoryListQuerySchema>;

export class CategoryListQueryDto extends createZodDto(categoryListQuerySchema) {}
