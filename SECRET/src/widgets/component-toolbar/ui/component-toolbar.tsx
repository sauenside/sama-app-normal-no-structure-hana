import { ComponentFilterMenu, ComponentSearch } from "@/features/component-filter";
import { ComponentSortMenu } from "@/features/component-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const ComponentToolbar = () => (
  <ResourcePageToolbar
    sort={<ComponentSortMenu />}
    search={<ComponentSearch />}
    filter={<ComponentFilterMenu />}
    chips={<FilterChips />}
  />
);
