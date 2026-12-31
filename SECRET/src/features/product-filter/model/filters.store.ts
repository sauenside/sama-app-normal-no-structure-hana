import type { ProductFilters } from "@/entities/product";
import { createFiltersStore } from "@/shared/lib/stores";

export const useProductFiltersStore = createFiltersStore<ProductFilters>({
  search: "",
  status: "all",
  categoryId: "all",
});
