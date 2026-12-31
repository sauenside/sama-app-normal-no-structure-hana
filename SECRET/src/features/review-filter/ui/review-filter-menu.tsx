import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { useReviewFiltersStore } from "../model/filters.store";
import { useReviewFilterSections } from "../model/use-review-filter-sections";

export const ReviewFilterMenu = createResourceFilterMenu({
  useStore: useReviewFiltersStore,
  useSections: useReviewFilterSections,
});
