import { AttributeFilterMenu, AttributeSearch } from "@/features/attribute-filter";
import { AttributeSortMenu } from "@/features/attribute-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const AttributeToolbar = () => (
  <ResourcePageToolbar
    sort={<AttributeSortMenu />}
    search={<AttributeSearch />}
    filter={<AttributeFilterMenu />}
    chips={<FilterChips />}
  />
);
