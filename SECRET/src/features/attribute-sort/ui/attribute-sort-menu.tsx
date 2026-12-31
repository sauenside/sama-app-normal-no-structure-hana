import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { useAttributeSortStore } from "../model/sort.store";

export const AttributeSortMenu = createResourceSortMenu({
  useStore: useAttributeSortStore,
  keys: SORT_KEYS,
});
