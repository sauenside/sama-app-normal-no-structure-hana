import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { useComponentSortStore } from "../model/sort.store";

export const ComponentSortMenu = createResourceSortMenu({
  useStore: useComponentSortStore,
  keys: SORT_KEYS,
});
