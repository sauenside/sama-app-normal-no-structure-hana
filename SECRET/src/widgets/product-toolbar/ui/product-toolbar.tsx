import { ProductFilterMenu, ProductSearch } from "@/features/product-filter";
import { ProductSortMenu } from "@/features/product-sort";
import { ResourcePageToolbar } from "@/shared/ui/templates/resource-page";
import { FilterChips } from "./filter-chips";

export const ProductToolbar = () => (
  <ResourcePageToolbar
    sort={<ProductSortMenu />}
    search={<ProductSearch />}
    filter={<ProductFilterMenu />}
    chips={<FilterChips />}
  />
);
