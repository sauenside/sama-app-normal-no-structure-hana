import { LabelFilterMenu, LabelSearch } from "@/features/label-filter";
import { LabelSortMenu } from "@/features/label-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const LabelToolbar = () => (
  <ResourcePageToolbar
    sort={<LabelSortMenu />}
    search={<LabelSearch />}
    filter={<LabelFilterMenu />}
    chips={<FilterChips />}
  />
);
