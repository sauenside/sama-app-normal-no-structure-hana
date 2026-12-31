import { useLabelList } from "@/entities/label";
import { useLabelFilterSections, useLabelFiltersStore } from "@/features/label-filter";
import { useLabelSortStore } from "@/features/label-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = useLabelFiltersStore.useValue();
  const sort = useLabelSortStore.useValue();
  return listTotal(useLabelList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: useLabelFiltersStore,
  useSections: useLabelFilterSections,
  useTotal,
});
