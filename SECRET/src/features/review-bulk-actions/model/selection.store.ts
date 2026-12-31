import type { Review } from "@/entities/review";
import { pick } from "@/shared/lib/collections";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", "type", "authorName"] as const satisfies readonly (keyof Review)[];

export type SelectedReview = Pick<Review, (typeof SELECTED_KEYS)[number]>;

export const useReviewSelection = createSelectionStore<SelectedReview>();

export const toSelectedReview = (review: SelectedReview): SelectedReview => pick(review, SELECTED_KEYS);
