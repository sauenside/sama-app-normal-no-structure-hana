import { useReviewList } from "@/entities/review";
import { useReviewFilterSections, useReviewFiltersStore } from "@/features/review-filter";
import { useReviewSortStore } from "@/features/review-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = useReviewFiltersStore.useValue();
  const sort = useReviewSortStore.useValue();
  return listTotal(useReviewList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: useReviewFiltersStore,
  useSections: useReviewFilterSections,
  useTotal,
});
