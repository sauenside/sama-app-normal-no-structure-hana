import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { useComponentFiltersStore } from "../model/filters.store";
import { useComponentFilterSections } from "../model/use-component-filter-sections";

export const ComponentFilterMenu = createResourceFilterMenu({
  useStore: useComponentFiltersStore,
  useSections: useComponentFilterSections,
});
