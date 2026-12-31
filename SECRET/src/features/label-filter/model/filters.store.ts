import type { LabelFilters } from "@/entities/label";
import { createFiltersStore } from "@/shared/lib/stores";

export const useLabelFiltersStore = createFiltersStore<LabelFilters>({
  search: "",
  status: "all",
});
