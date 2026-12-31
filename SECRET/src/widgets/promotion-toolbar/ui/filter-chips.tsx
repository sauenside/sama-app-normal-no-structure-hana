import { usePromotionList } from "@/entities/promotion";
import { usePromotionFilterSections, usePromotionFiltersStore } from "@/features/promotion-filter";
import { usePromotionSortStore } from "@/features/promotion-sort";
import { createResourceFilterChips, listTotal } from "@/shared/ui/resource-kit";

// Тот же запрос, что у таблицы: React Query не отправит его второй раз
const useTotal = () => {
  const filters = usePromotionFiltersStore.useValue();
  const sort = usePromotionSortStore.useValue();
  return listTotal(usePromotionList({ filters, sort }));
};

export const FilterChips = createResourceFilterChips({
  useStore: usePromotionFiltersStore,
  useSections: usePromotionFilterSections,
  useTotal,
});
