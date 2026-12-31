import { reviewDictionary } from "@/entities/review";
import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { useReviewSortStore } from "../model/sort.store";

export const ReviewSortMenu = createResourceSortMenu({
  useStore: useReviewSortStore,
  keys: SORT_KEYS,
  dictionary: reviewDictionary,
});
