import { createResourceFilterMenu } from "@/shared/ui/resource-kit";
import { useLabelFiltersStore } from "../model/filters.store";
import { useLabelFilterSections } from "../model/use-label-filter-sections";

export const LabelFilterMenu = createResourceFilterMenu({
  useStore: useLabelFiltersStore,
  useSections: useLabelFilterSections,
});
