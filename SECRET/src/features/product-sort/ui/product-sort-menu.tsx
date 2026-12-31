import { productDictionary } from "@/entities/product";
import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { useProductSortStore } from "../model/sort.store";

export const ProductSortMenu = createResourceSortMenu({
  useStore: useProductSortStore,
  keys: SORT_KEYS,
  dictionary: productDictionary,
});
