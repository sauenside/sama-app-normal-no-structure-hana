import type { Review } from "@/shared/database";

// Контакт остаётся в админке: покупатель оставил его заведению, а не всем
export const toClientReview = ({ id, authorName, rating, content, reply, createdAt }: Review) => ({
  id,
  authorName,
  rating,
  content,
  reply,
  createdAt,
});

// Среднее до десятых: 4.3333 → 4.3, без отзывов null
export const toAverageRating = (average: number | null) => (average === null ? null : Math.round(average * 10) / 10);
