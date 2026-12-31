import { useModifierList } from "@/entities/modifier";
import { useModifierFilterSections, useModifierFiltersStore } from "@/features/modifier-filter";
import { useModifierSortStore } from "@/features/modifier-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = useModifierFiltersStore.useValue();
  const sort = useModifierSortStore.useValue();
  return listTotal(useModifierList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: useModifierFiltersStore,
  useSections: useModifierFilterSections,
  useTotal,
});
