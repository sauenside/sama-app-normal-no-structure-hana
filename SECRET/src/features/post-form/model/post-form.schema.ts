import { z } from "zod";
import { mediaSchema } from "@/entities/media";
import { postDictionary, type Post, type PostInput } from "@/entities/post";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { INCOMPLETE_DATE, fromDateInput, toDateInput } from "@/shared/lib/date-input";
import { fillText } from "@/shared/lib/formatters";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedShape } from "@/shared/lib/localized";
import { createFieldRules } from "@/shared/lib/schemas";

// Те же границы проверяет сервер
const TITLE_MAX = 200;
const CONTENT_MAX = 20_000;
const PICTURES_MAX = 50;

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);
  const { rules } = commonDictionary[panelLocale];

  return z.object({
    slug: fields.slug,
    // true, пока адрес не меняли вручную: тогда он собирается из заголовка
    slugAuto: z.boolean(),
    ...localizedShape("title", fields.text(TITLE_MAX, z.string().trim())),
    ...localizedShape("content", fields.text(CONTENT_MAX)),
    pictures: z.array(mediaSchema).max(PICTURES_MAX, fillText(rules.tooMany, { count: PICTURES_MAX })),
    isListed: z.boolean(),
    // Местное время «2026-12-31T23:59»
    publishedAt: z.string().refine((value) => value !== "" && value !== INCOMPLETE_DATE, rules.date),
    isEnabled: z.boolean(),
  });
};

export type PostFormValues = z.infer<ReturnType<typeof createFormShape>>;

// panelLocale — язык текстов об ошибках. Заголовок обязателен хотя бы на одном языке
export const createPostFormSchema = (panelLocale: Locale) => {
  const { rules } = postDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    if (isLocalizedEmpty(values, "title")) {
      context.addIssue({ code: "custom", path: [localizedKey("title", panelLocale)], message: rules.title });
    }
  });
};

export const toFormValues = (post: Post | undefined): PostFormValues => ({
  slug: post?.slug ?? "",
  slugAuto: !post,
  ...localizedFields("title", (key) => post?.[key] ?? ""),
  ...localizedFields("content", (key) => post?.[key] ?? ""),
  pictures: post?.pictures ?? [],
  isListed: post?.isListed ?? true,
  publishedAt: toDateInput(post?.publishedAt ?? new Date().toISOString()),
  isEnabled: post?.isEnabled ?? true,
});

// Пустой текст сервер хранит как null; без даты форма не отправляется
export const toPostInput = ({ pictures, slugAuto: _slugAuto, ...values }: PostFormValues): PostInput => ({
  ...values,
  slug: values.slug.trim(),
  ...localizedFields("title", (key) => values[key].trim()),
  ...localizedFields("content", (key) => values[key].trim()),
  publishedAt: fromDateInput(values.publishedAt) as string,
  pictureIds: pictures.map(({ id }) => id),
});
