import type { ComponentFilters } from "@/entities/component";
import { createFiltersStore } from "@/shared/lib/stores";

export const useComponentFiltersStore = createFiltersStore<ComponentFilters>({
  search: "",
  status: "all",
  allergen: "all",
});
