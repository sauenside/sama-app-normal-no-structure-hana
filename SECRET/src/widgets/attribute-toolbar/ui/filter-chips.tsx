import { useAttributeList } from "@/entities/attribute";
import { useAttributeFilterSections, useAttributeFiltersStore } from "@/features/attribute-filter";
import { useAttributeSortStore } from "@/features/attribute-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = useAttributeFiltersStore.useValue();
  const sort = useAttributeSortStore.useValue();
  return listTotal(useAttributeList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: useAttributeFiltersStore,
  useSections: useAttributeFilterSections,
  useTotal,
});
