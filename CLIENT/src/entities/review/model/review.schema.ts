import { z } from "zod";

// Показанный отзыв. Предложения и жалобы сюда не попадают
const reviewSchema = z.object({
  id: z.string(),
  authorName: z.string(),
  rating: z.number().int(),
  content: z.string().nullable(),
  // Ответ заведения
  reply: z.string().nullable(),
  createdAt: z.string(),
});

export const reviewPageSchema = z.object({
  items: z.array(reviewSchema),
});

export type Review = z.infer<typeof reviewSchema>;

export const REVIEW_TYPES = ["REVIEW", "SUGGESTION", "COMPLAINT"] as const;

export type ReviewType = (typeof REVIEW_TYPES)[number];

// Что отправляет форма. Пустые поля не отправляем
export type NewReview = {
  type: ReviewType;
  authorName: string;
  contact?: string;
  // Только у отзыва
  rating?: number;
  content?: string;
  // Согласие на обработку персональных данных, без него API не примет
  isConsentGiven: boolean;
};
