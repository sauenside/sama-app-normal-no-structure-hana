import { z } from "zod";

// thumb — для маленьких квадратов, card — для карточек, full — во весь экран
export const pictureSchema = z.object({
  id: z.string(),
  urls: z.object({ thumb: z.string(), card: z.string(), full: z.string() }),
});

// Как выглядит запись: фото, эмодзи или ничего
export const appearanceShape = {
  mediaType: z.enum(["NONE", "PICTURE", "EMOJI"]),
  emoji: z.string().nullable(),
};

export const mediaShape = {
  ...appearanceShape,
  picture: pictureSchema.nullable(),
};

const mediaSchema = z.object(mediaShape);

export type Media = z.infer<typeof mediaSchema>;

export type Picture = z.infer<typeof pictureSchema>;
