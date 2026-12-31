import { z } from "zod";
import { AttributeType } from "@/shared/database";
import { localizedShape } from "@/shared/i18n";
import { colorSchema, createZodDto, nameSchema, noteSchema, optionalTextSchema, positionSchema } from "@/shared/zod";

const VALUES_MAX = 200;

const unitSchema = optionalTextSchema(20);

// Значение всегда приходит целиком, его позиция — место в списке
export const attributeValueSchema = z.strictObject({
  ...localizedShape("name", nameSchema),
  color: colorSchema.nullable(),
});

// Пустой список допустим только у числа и «да или нет», это проверяет сервис
export const valueListSchema = <T extends z.ZodType>(value: T) => z.array(value).max(VALUES_MAX);

export const createAttributeSchema = z.strictObject({
  ...localizedShape("name", nameSchema),
  note: noteSchema,
  type: z.enum(AttributeType),
  ...localizedShape("unit", unitSchema),
  isFilterable: z.boolean().optional(),
  isEnabled: z.boolean().optional(),
  // Без позиции атрибут встаёт последним
  position: positionSchema.optional(),
  values: valueListSchema(attributeValueSchema),
});

export class CreateAttributeDto extends createZodDto(createAttributeSchema) {}
