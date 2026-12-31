import { CategoryFilterMenu, CategorySearch } from "@/features/category-filter";
import { CategorySortMenu } from "@/features/category-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const CategoryToolbar = () => (
  <ResourcePageToolbar
    sort={<CategorySortMenu />}
    search={<CategorySearch />}
    filter={<CategoryFilterMenu />}
    chips={<FilterChips />}
  />
);
