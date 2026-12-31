import type { AttributeFilters } from "@/entities/attribute";
import { createFiltersStore } from "@/shared/lib/stores";

export const useAttributeFiltersStore = createFiltersStore<AttributeFilters>({
  search: "",
  status: "all",
  type: "all",
  filterable: "all",
});
