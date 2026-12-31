import { promotionDictionary } from "@/entities/promotion";
import { createResourceSearch } from "@/shared/ui/resource-kit";
import { usePromotionFiltersStore } from "../model/filters.store";

export const PromotionSearch = createResourceSearch({
  useStore: usePromotionFiltersStore,
  id: "promotion-search",
  dictionary: promotionDictionary,
});
