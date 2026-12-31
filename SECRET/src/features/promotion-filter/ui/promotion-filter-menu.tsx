import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { usePromotionFiltersStore } from "../model/filters.store";
import { usePromotionFilterSections } from "../model/use-promotion-filter-sections";

export const PromotionFilterMenu = createResourceFilterMenu({
  useStore: usePromotionFiltersStore,
  useSections: usePromotionFilterSections,
});
