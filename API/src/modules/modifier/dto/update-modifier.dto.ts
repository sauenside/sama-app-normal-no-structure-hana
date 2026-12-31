import type { z } from "zod";
import { idSchema } from "@/shared/dto";
import { createZodDto, requireAnyField } from "@/shared/zod";
import { createModifierSchema, modifierOptionSchema, optionListSchema } from "./create-modifier.dto";

// id есть — меняем этот вариант, нет — добавляем новый; вариант, которого нет в списке, удаляется
const savedOptionSchema = modifierOptionSchema.extend({ id: idSchema.optional() });

export type SavedOption = z.infer<typeof savedOptionSchema>;

const updateModifierSchema = requireAnyField(
  createModifierSchema.extend({ options: optionListSchema(savedOptionSchema) }).partial(),
);

export class UpdateModifierDto extends createZodDto(updateModifierSchema) {}
