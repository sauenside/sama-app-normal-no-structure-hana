import { z } from "zod";
import { mediaSchema } from "./media.schema";

export const mediaTypeSchema = z.enum(["NONE", "EMOJI", "PICTURE"]);

export type MediaType = z.infer<typeof mediaTypeSchema>;

const emojiSchema = z.string().nullable();

// Оформление записи в ответе API: ничего, эмодзи или картинка
export const appearanceShape = {
  mediaType: mediaTypeSchema,
  emoji: emojiSchema,
  picture: mediaSchema.nullable(),
};

export type Appearance = z.infer<z.ZodObject<typeof appearanceShape>>;

// То же в запросе: вместо картинки — её id
export const appearanceInputShape = {
  mediaType: mediaTypeSchema,
  emoji: emojiSchema,
  pictureId: z.string().nullable(),
};
