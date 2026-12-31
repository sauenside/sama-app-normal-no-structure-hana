import { z } from "zod";
import { idSchema } from "@/shared/dto";
import { localizedShape } from "@/shared/i18n";
import { createZodDto, descriptionSchema, nameSchema, noteSchema, positionSchema, priceSchema } from "@/shared/zod";

const OPTIONS_MAX = 100;

// Вариант всегда приходит целиком, его позиция — место в списке
export const modifierOptionSchema = z.strictObject({
  ...localizedShape("name", nameSchema),
  // Что вариант добавляет в продукт; null — ничего, например «300 мл»
  componentId: idSchema.nullable(),
  // Доплата к цене продукта
  price: priceSchema,
  isDefault: z.boolean(),
  isActive: z.boolean(),
  isEnabled: z.boolean(),
});

export const optionListSchema = <T extends z.ZodType>(option: T) => z.array(option).min(1).max(OPTIONS_MAX);

export const createModifierSchema = z.strictObject({
  ...localizedShape("name", nameSchema),
  ...localizedShape("description", descriptionSchema),
  note: noteSchema,
  isRequired: z.boolean().optional(),
  // null — без ограничения
  maxSelect: z.number().int().min(1).max(OPTIONS_MAX).nullable().optional(),
  isActive: z.boolean().optional(),
  isEnabled: z.boolean().optional(),
  // Без позиции модификатор встаёт последним
  position: positionSchema.optional(),
  options: optionListSchema(modifierOptionSchema),
});

export class CreateModifierDto extends createZodDto(createModifierSchema) {}
