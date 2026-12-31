import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { useCategoryFiltersStore } from "../model/filters.store";
import { useCategoryFilterSections } from "../model/use-category-filter-sections";

export const CategoryFilterMenu = createResourceFilterMenu({
  useStore: useCategoryFiltersStore,
  useSections: useCategoryFilterSections,
});
