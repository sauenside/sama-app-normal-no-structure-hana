import { useComponentList } from "@/entities/component";
import { useComponentFilterSections, useComponentFiltersStore } from "@/features/component-filter";
import { useComponentSortStore } from "@/features/component-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = useComponentFiltersStore.useValue();
  const sort = useComponentSortStore.useValue();
  return listTotal(useComponentList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: useComponentFiltersStore,
  useSections: useComponentFilterSections,
  useTotal,
});
