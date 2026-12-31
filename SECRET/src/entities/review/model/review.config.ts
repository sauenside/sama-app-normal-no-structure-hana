import { reviewStatusSchema, reviewTypeSchema, type ReviewStatus, type ReviewType } from "./schemas";

export const REVIEW_TYPES = reviewTypeSchema.options;

export const REVIEW_STATUSES = reviewStatusSchema.options;

// На сайт попадает только отзыв, те же правила проверяет сервер
const PRIVATE_STATUSES: ReviewStatus[] = ["NEW", "RESOLVED"];

export const REVIEW_TYPE_STATUSES: Record<ReviewType, ReviewStatus[]> = {
  REVIEW: ["NEW", "PUBLISHED", "HIDDEN"],
  SUGGESTION: PRIVATE_STATUSES,
  COMPLAINT: PRIVATE_STATUSES,
};
