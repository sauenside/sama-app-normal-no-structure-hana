import type { ReviewSortKey } from "@/entities/review";
import { createSortStore } from "@/shared/lib/stores";

// Сначала свежие
export const useReviewSortStore = createSortStore<ReviewSortKey>({ key: "createdAt", order: "desc" });
