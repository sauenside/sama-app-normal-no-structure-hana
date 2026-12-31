import { reviewHooks } from "./review.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш отзывов. Создания нет, отзывы приходят с сайта
export const useUpdateReview = reviewHooks.useUpdate;
export const useBulkUpdateReviews = reviewHooks.useBulkUpdate;
export const useBulkDeleteReviews = reviewHooks.useBulkDelete;
