import { useCategoryList } from "@/entities/category";
import { useCategoryFilterSections, useCategoryFiltersStore } from "@/features/category-filter";
import { useCategorySortStore } from "@/features/category-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = useCategoryFiltersStore.useValue();
  const sort = useCategorySortStore.useValue();
  return listTotal(useCategoryList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: useCategoryFiltersStore,
  useSections: useCategoryFilterSections,
  useTotal,
});
