import { z } from "zod";
import { idSetSchema } from "@/shared/dto";
import { localizedShape } from "@/shared/i18n";
import { createZodDto, optionalTextSchema, slugSchema } from "@/shared/zod";

const PICTURES_MAX = 50;

export const createPostSchema = z.strictObject({
  slug: slugSchema,
  // Пустое допустимо: обязательность по включённым языкам сайта проверяет сервис
  ...localizedShape("title", z.string().trim().max(200)),
  ...localizedShape("content", optionalTextSchema(20_000)),
  // Первое фото — обложка
  pictureIds: idSetSchema(PICTURES_MAX).optional(),
  isListed: z.boolean().optional(),
  // Без даты публикация выходит сразу
  publishedAt: z.iso
    .datetime({ offset: true })
    .transform((value) => new Date(value))
    .optional(),
  isEnabled: z.boolean().optional(),
});

export class CreatePostDto extends createZodDto(createPostSchema) {}
