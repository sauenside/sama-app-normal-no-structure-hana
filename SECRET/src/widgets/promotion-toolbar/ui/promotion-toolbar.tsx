import { PromotionFilterMenu, PromotionSearch } from "@/features/promotion-filter";
import { PromotionSortMenu } from "@/features/promotion-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const PromotionToolbar = () => (
  <ResourcePageToolbar
    sort={<PromotionSortMenu />}
    search={<PromotionSearch />}
    filter={<PromotionFilterMenu />}
    chips={<FilterChips />}
  />
);
