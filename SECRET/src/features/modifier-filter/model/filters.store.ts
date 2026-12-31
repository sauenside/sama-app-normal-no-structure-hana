import type { ModifierFilters } from "@/entities/modifier";
import { createFiltersStore } from "@/shared/lib/stores";

export const useModifierFiltersStore = createFiltersStore<ModifierFilters>({
  search: "",
  status: "all",
  selection: "all",
});
