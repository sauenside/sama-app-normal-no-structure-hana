import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { usePostFiltersStore } from "../model/filters.store";
import { usePostFilterSections } from "../model/use-post-filter-sections";

export const PostFilterMenu = createResourceFilterMenu({
  useStore: usePostFiltersStore,
  useSections: usePostFilterSections,
});
