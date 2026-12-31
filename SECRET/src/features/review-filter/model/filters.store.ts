import type { ReviewFilters } from "@/entities/review";
import { createFiltersStore } from "@/shared/lib/stores";

export const useReviewFiltersStore = createFiltersStore<ReviewFilters>({
  search: "",
  type: "all",
  status: "all",
  rating: "all",
});
