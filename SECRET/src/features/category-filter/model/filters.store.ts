import type { CategoryFilters } from "@/entities/category";
import { createFiltersStore } from "@/shared/lib/stores";

export const useCategoryFiltersStore = createFiltersStore<CategoryFilters>({
  search: "",
  status: "all",
  parentId: "all",
  mediaType: "all",
  products: "all",
});
