import { ModifierFilterMenu, ModifierSearch } from "@/features/modifier-filter";
import { ModifierSortMenu } from "@/features/modifier-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const ModifierToolbar = () => (
  <ResourcePageToolbar
    sort={<ModifierSortMenu />}
    search={<ModifierSearch />}
    filter={<ModifierFilterMenu />}
    chips={<FilterChips />}
  />
);
