import type { PromotionFilters } from "@/entities/promotion";
import { createFiltersStore } from "@/shared/lib/stores";

export const usePromotionFiltersStore = createFiltersStore<PromotionFilters>({
  search: "",
  status: "all",
  phase: "all",
  discountType: "all",
});
