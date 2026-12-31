import { z } from "zod";
import { MediaType } from "../database";
import { idSchema } from "../dto";
import { AppError } from "../errors";
import { emojiSchema } from "../zod";

export type Media = {
  mediaType: MediaType;
  pictureId: string | null;
  emoji: string | null;
};

export const mediaShape = {
  mediaType: z.enum(MediaType).optional(),
  pictureId: idSchema.nullable().optional(),
  emoji: emojiSchema,
};

const mediaRequired = (field: "pictureId" | "emoji", mediaType: MediaType) =>
  AppError.validation({ [field]: `required for media type: "${mediaType}"` });

const NO_MEDIA: Media = { mediaType: MediaType.NONE, pictureId: null, emoji: null };

// Изменения поверх сохранённого. Оставляет только поле выбранного типа медиа, остальные обнуляет
export const resolveMedia = (changes: Partial<Media>, saved: Media = NO_MEDIA): Media => {
  const mediaType = changes.mediaType ?? saved.mediaType;
  const pictureId = changes.pictureId === undefined ? saved.pictureId : changes.pictureId;
  const emoji = changes.emoji === undefined ? saved.emoji : changes.emoji;

  switch (mediaType) {
    case MediaType.PICTURE:
      if (!pictureId) throw mediaRequired("pictureId", mediaType);
      return { mediaType, pictureId, emoji: null };
    case MediaType.EMOJI:
      if (!emoji) throw mediaRequired("emoji", mediaType);
      return { mediaType, pictureId: null, emoji };
    default:
      return { mediaType, pictureId: null, emoji: null };
  }
};
