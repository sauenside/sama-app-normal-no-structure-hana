import { useVacancyList } from "@/entities/vacancy";
import { useVacancyFilterSections, useVacancyFiltersStore } from "@/features/vacancy-filter";
import { useVacancySortStore } from "@/features/vacancy-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = useVacancyFiltersStore.useValue();
  const sort = useVacancySortStore.useValue();
  return listTotal(useVacancyList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: useVacancyFiltersStore,
  useSections: useVacancyFilterSections,
  useTotal,
});
