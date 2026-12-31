import { z } from "zod";
import { mediaSchema } from "@/entities/media/@x/post";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask, localizedShape } from "@/shared/lib/localized";
import { recordShape } from "@/shared/lib/schemas";

const postBaseSchema = z.object({
  ...recordShape,
  slug: z.string(),
  ...localizedShape("title", z.string()),
  // Есть ли в новостях; если нет, открывается только по ссылке или QR-коду
  isListed: z.boolean(),
  // Дата в новостях; будущая — новость появится сама
  publishedAt: z.string(),
  isEnabled: z.boolean(),
});

// Строка списка: без текста, вместо галереи обложка
const postListItemSchema = postBaseSchema.extend({ cover: mediaSchema.nullable() });

export type PostListItem = z.infer<typeof postListItemSchema>;

export const postPageSchema = cursorPageSchema(postListItemSchema);

export type PostPage = CursorPage<PostListItem>;

// Новость или рассказ о вещи
export const postSchema = postBaseSchema.extend({
  ...localizedShape("content", z.string().nullable()),
  // Первое фото — обложка
  pictures: z.array(mediaSchema),
});

export type Post = z.infer<typeof postSchema>;

// Статистика по всем публикациям, без учёта фильтров
export const postMetricsSchema = z.object({
  total: z.number().int(),
  status: z.object({
    visible: z.number().int(),
    hidden: z.number().int(),
  }),
  place: z.object({
    listed: z.number().int(),
    unlisted: z.number().int(),
  }),
});

export type PostMetrics = z.infer<typeof postMetricsSchema>;

// Тело запроса на создание и изменение
const postInputSchema = postSchema
  .pick({
    slug: true,
    ...localizedMask("title"),
    ...localizedMask("content"),
    isListed: true,
    publishedAt: true,
    isEnabled: true,
  })
  .extend({ pictureIds: z.array(z.string()) });

export type PostInput = z.infer<typeof postInputSchema>;
