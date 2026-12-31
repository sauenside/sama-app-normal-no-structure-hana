import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { useProductFiltersStore } from "../model/filters.store";
import { useProductFilterSections } from "../model/use-product-filter-sections";

export const ProductFilterMenu = createResourceFilterMenu({
  useStore: useProductFiltersStore,
  useSections: useProductFilterSections,
});
