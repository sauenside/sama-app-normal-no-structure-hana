import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import { visibilityToFlags, type VisibilityStatus } from "@/shared/lib/visibility";
import {
  productMetricsSchema,
  productPageSchema,
  productSchema,
  type Product,
  type ProductInput,
  type ProductMetrics,
  type ProductPage,
} from "../model/schemas";

export type ProductFilters = {
  search: string;
  status: "all" | VisibilityStatus;
  // Вместе с продуктами подкатегорий
  categoryId: "all" | (string & {});
};

export type ProductSortKey = "position" | "name" | "price" | "updatedAt" | "createdAt";

type ProductSort = SortValue<ProductSortKey>;

export type ProductListQuery = {
  filters: ProductFilters;
  sort: ProductSort;
};

type ProductListParams = ProductListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика
export type ProductApi = ResourceApi<Product, ProductPage, ProductInput, ProductListParams> & {
  metrics: () => Promise<ProductMetrics>;
};

const PATH = "/products";

export const productApi: ProductApi = {
  ...createResourceApi<Product, ProductPage, ProductInput, ProductListParams>({
    path: PATH,
    itemSchema: productSchema,
    pageSchema: productPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      ...(filters.status === "all" ? {} : visibilityToFlags(filters.status)),
      categoryId: filters.categoryId === "all" ? undefined : filters.categoryId,
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => productMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
};
