import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { useAttributeFiltersStore } from "../model/filters.store";
import { useAttributeFilterSections } from "../model/use-attribute-filter-sections";

export const AttributeFilterMenu = createResourceFilterMenu({
  useStore: useAttributeFiltersStore,
  useSections: useAttributeFilterSections,
});
