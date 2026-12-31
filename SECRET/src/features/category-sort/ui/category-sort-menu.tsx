import { categoryDictionary } from "@/entities/category";
import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { useCategorySortStore } from "../model/sort.store";

export const CategorySortMenu = createResourceSortMenu({
  useStore: useCategorySortStore,
  keys: SORT_KEYS,
  dictionary: categoryDictionary,
});
