import { z } from "zod";
import { idSchema, idSetSchema } from "@/shared/dto";
import { localizedShape } from "@/shared/i18n";
import { mediaShape } from "@/shared/media";
import { createZodDto, descriptionSchema, nameSchema, positionSchema } from "@/shared/zod";

const ATTRIBUTES_MAX = 200;

export const createCategorySchema = z.strictObject({
  parentId: idSchema.nullable().optional(),
  ...localizedShape("name", nameSchema),
  ...localizedShape("description", descriptionSchema),
  isActive: z.boolean().optional(),
  isEnabled: z.boolean().optional(),
  // Без позиции категория встаёт последней на своём уровне
  position: positionSchema.optional(),
  ...mediaShape,
  // Характеристики продуктов этой категории; подкатегории получают и атрибуты родителя
  attributeIds: idSetSchema(ATTRIBUTES_MAX).optional(),
});

export class CreateCategoryDto extends createZodDto(createCategorySchema) {}
