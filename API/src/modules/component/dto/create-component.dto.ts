import { z } from "zod";
import { localizedShape } from "@/shared/i18n";
import { mediaShape } from "@/shared/media";
import { createZodDto, nameSchema, noteSchema, positionSchema } from "@/shared/zod";

export const createComponentSchema = z.strictObject({
  ...localizedShape("name", nameSchema),
  note: noteSchema,
  ...mediaShape,
  isAllergen: z.boolean().optional(),
  isEnabled: z.boolean().optional(),
  // Без позиции компонент встаёт последним
  position: positionSchema.optional(),
});

export class CreateComponentDto extends createZodDto(createComponentSchema) {}
