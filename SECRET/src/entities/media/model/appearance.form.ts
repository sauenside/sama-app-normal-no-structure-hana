import { z } from "zod";
import { mediaSchema, mediaTypeSchema, type Appearance } from "./schemas";

// Поля формы: выбранное раньше не теряется, пока переключают тип
export const appearanceFormShape = {
  mediaType: mediaTypeSchema,
  emoji: z.string(),
  picture: mediaSchema.nullable(),
};

export type AppearanceFormValues = z.infer<z.ZodObject<typeof appearanceFormShape>>;

// Какое поле выбранного типа не заполнено
export const getAppearanceIssue = ({ mediaType, emoji, picture }: AppearanceFormValues) => {
  if (mediaType === "EMOJI" && !emoji.trim()) return "emoji";
  if (mediaType === "PICTURE" && !picture) return "picture";
  return undefined;
};

export const toAppearanceFormValues = ({ mediaType, emoji, picture }: Appearance): AppearanceFormValues => ({
  mediaType,
  emoji: emoji ?? "",
  picture,
});

// В API уходит только то, что относится к выбранному типу оформления
export const toAppearanceInput = ({ mediaType, emoji, picture }: AppearanceFormValues) => ({
  mediaType,
  emoji: mediaType === "EMOJI" ? emoji.trim() : null,
  pictureId: mediaType === "PICTURE" ? (picture?.id ?? null) : null,
});
