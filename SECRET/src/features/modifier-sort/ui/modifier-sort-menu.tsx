import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { useModifierSortStore } from "../model/sort.store";

export const ModifierSortMenu = createResourceSortMenu({
  useStore: useModifierSortStore,
  keys: SORT_KEYS,
});
