import { z } from "zod";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { recordShape } from "@/shared/lib/schemas";

// Отзыв видят все, предложение и жалобу только владелец
export const reviewTypeSchema = z.enum(["REVIEW", "SUGGESTION", "COMPLAINT"]);

export type ReviewType = z.infer<typeof reviewTypeSchema>;

// Новый ждёт решения. Отзыв показывают или скрывают, предложение и жалобу отмечают разобранными
export const reviewStatusSchema = z.enum(["NEW", "PUBLISHED", "HIDDEN", "RESOLVED"]);

export type ReviewStatus = z.infer<typeof reviewStatusSchema>;

export const reviewSchema = z.object({
  ...recordShape,
  type: reviewTypeSchema,
  authorName: z.string(),
  // Как связаться, на сайте не показывается
  contact: z.string().nullable(),
  // От 1 до 5, есть только у отзыва
  rating: z.number().int().nullable(),
  content: z.string().nullable(),
  // Ответ заведения
  reply: z.string().nullable(),
  status: reviewStatusSchema,
});

export type Review = z.infer<typeof reviewSchema>;

export const reviewPageSchema = cursorPageSchema(reviewSchema);

export type ReviewPage = CursorPage<Review>;

// Статистика по всем обращениям, без учёта фильтров
export const reviewMetricsSchema = z.object({
  total: z.number().int(),
  status: z.object({
    new: z.number().int(),
    published: z.number().int(),
    hidden: z.number().int(),
    resolved: z.number().int(),
  }),
  // По показанным отзывам, как на сайте; null — таких ещё нет
  averageRating: z.number().nullable(),
});

export type ReviewMetrics = z.infer<typeof reviewMetricsSchema>;

// Слова и оценку покупателя изменить нельзя
const reviewInputSchema = reviewSchema.pick({ reply: true, status: true });

export type ReviewInput = z.infer<typeof reviewInputSchema>;

export type ReviewStatusPatch = Pick<ReviewInput, "status">;
