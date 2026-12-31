import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { useVacancyFiltersStore } from "../model/filters.store";
import { useVacancyFilterSections } from "../model/use-vacancy-filter-sections";

export const VacancyFilterMenu = createResourceFilterMenu({
  useStore: useVacancyFiltersStore,
  useSections: useVacancyFilterSections,
});
