import { z } from "zod";
import { localizedShape } from "@/shared/i18n";
import { colorSchema, createZodDto, emojiSchema, nameSchema, positionSchema } from "@/shared/zod";

export const createLabelSchema = z.strictObject({
  ...localizedShape("name", nameSchema),
  emoji: emojiSchema,
  color: colorSchema,
  isEnabled: z.boolean().optional(),
  // Без позиции метка встаёт последней
  position: positionSchema.optional(),
});

export class CreateLabelDto extends createZodDto(createLabelSchema) {}
