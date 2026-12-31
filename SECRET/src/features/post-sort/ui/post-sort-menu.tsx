import { postDictionary } from "@/entities/post";
import { createResourceSortMenu } from "@/shared/ui/resource-kit";
import { SORT_KEYS } from "../model/sort-keys.config";
import { usePostSortStore } from "../model/sort.store";

export const PostSortMenu = createResourceSortMenu({
  useStore: usePostSortStore,
  keys: SORT_KEYS,
  dictionary: postDictionary,
});
