import { usePostList } from "@/entities/post";
import { usePostFilterSections, usePostFiltersStore } from "@/features/post-filter";
import { usePostSortStore } from "@/features/post-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = usePostFiltersStore.useValue();
  const sort = usePostSortStore.useValue();
  return listTotal(usePostList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: usePostFiltersStore,
  useSections: usePostFilterSections,
  useTotal,
});
