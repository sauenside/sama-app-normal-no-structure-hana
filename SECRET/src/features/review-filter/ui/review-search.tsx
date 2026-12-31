import { reviewDictionary } from "@/entities/review";
import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useReviewFiltersStore } from "../model/filters.store";

export const ReviewSearch = createResourceSearch({
  useStore: useReviewFiltersStore,
  id: "review-search",
  dictionary: reviewDictionary,
});
