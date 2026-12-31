import type { z } from "zod";
import { idSchema } from "@/shared/dto";
import { createZodDto, requireAnyField } from "@/shared/zod";
import { attributeValueSchema, createAttributeSchema, valueListSchema } from "./create-attribute.dto";

// id есть — меняем это значение, нет — добавляем новое; значение, которого нет в списке, удаляется
const savedValueSchema = attributeValueSchema.extend({ id: idSchema.optional() });

export type SavedValue = z.infer<typeof savedValueSchema>;

// Тип после создания не меняется: у продуктов уже могут быть значения
const updateAttributeSchema = requireAnyField(
  createAttributeSchema
    .omit({ type: true })
    .extend({ values: valueListSchema(savedValueSchema) })
    .partial(),
);

export class UpdateAttributeDto extends createZodDto(updateAttributeSchema) {}
