import { vacancyDictionary } from "@/entities/vacancy";
import { createResourceSearch } from "@/shared/ui/resource-kit";
import { useVacancyFiltersStore } from "../model/filters.store";

export const VacancySearch = createResourceSearch({
  useStore: useVacancyFiltersStore,
  id: "vacancy-search",
  dictionary: vacancyDictionary,
});
