import { ReviewFilterMenu, ReviewSearch } from "@/features/review-filter";
import { ReviewSortMenu } from "@/features/review-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const ReviewToolbar = () => (
  <ResourcePageToolbar
    sort={<ReviewSortMenu />}
    search={<ReviewSearch />}
    filter={<ReviewFilterMenu />}
    chips={<FilterChips />}
  />
);
