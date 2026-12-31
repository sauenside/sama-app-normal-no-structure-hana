import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { useModifierFiltersStore } from "../model/filters.store";
import { useModifierFilterSections } from "../model/use-modifier-filter-sections";

export const ModifierFilterMenu = createResourceFilterMenu({
  useStore: useModifierFiltersStore,
  useSections: useModifierFilterSections,
});
