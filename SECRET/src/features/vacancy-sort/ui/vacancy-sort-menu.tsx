import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { useVacancySortStore } from "../model/sort.store";

export const VacancySortMenu = createResourceSortMenu({
  useStore: useVacancySortStore,
  keys: SORT_KEYS,
});
