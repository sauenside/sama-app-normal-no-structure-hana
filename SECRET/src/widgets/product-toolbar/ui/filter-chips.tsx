import { useProductList } from "@/entities/product";
import { useProductFilterSections, useProductFiltersStore } from "@/features/product-filter";
import { useProductSortStore } from "@/features/product-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = useProductFiltersStore.useValue();
  const sort = useProductSortStore.useValue();
  return listTotal(useProductList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: useProductFiltersStore,
  useSections: useProductFilterSections,
  useTotal,
});
