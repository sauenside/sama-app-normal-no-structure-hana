import type { VacancyFilters } from "@/entities/vacancy";
import { createFiltersStore } from "@/shared/lib/stores";

export const useVacancyFiltersStore = createFiltersStore<VacancyFilters>({
  search: "",
  status: "all",
  employmentType: "all",
});
