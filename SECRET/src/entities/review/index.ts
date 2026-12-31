// Модель
export { reviewStatusSchema, type Review, type ReviewInput, type ReviewStatusPatch } from "./model/schemas";
export { REVIEW_STATUSES, REVIEW_TYPES, REVIEW_TYPE_STATUSES } from "./model/review.config";

// Тексты на трёх языках
export { reviewDictionary } from "./dictionary/review.dictionary";

// Интерфейс
export { ReviewDot, ReviewStatus } from "./ui/review-status";

// API
export * from "./api";
