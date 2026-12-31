import { promotionDictionary } from "@/entities/promotion";
import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { usePromotionSortStore } from "../model/sort.store";

export const PromotionSortMenu = createResourceSortMenu({
  useStore: usePromotionSortStore,
  keys: SORT_KEYS,
  dictionary: promotionDictionary,
});
