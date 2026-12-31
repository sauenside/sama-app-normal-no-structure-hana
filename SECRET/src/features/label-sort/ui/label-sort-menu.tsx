import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { useLabelSortStore } from "../model/sort.store";

export const LabelSortMenu = createResourceSortMenu({
  useStore: useLabelSortStore,
  keys: SORT_KEYS,
});
