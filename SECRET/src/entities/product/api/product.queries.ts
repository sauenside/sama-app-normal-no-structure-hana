import { useQuery } from "@tanstack/react-query";
import { categoryKeys } from "@/entities/category/@x/product";
import { promotionKeys } from "@/entities/promotion/@x/product";
import { loadAllPages } from "@/shared/api/client";
import { createResourceHooks } from "@/shared/api/factories";
import { productApi, type ProductListQuery } from "./product.api";
import { productKeys } from "./product.keys";

const PAGE_SIZE = 20;

export const productHooks = createResourceHooks({
  keys: productKeys,
  api: productApi,
  relatedKeys: [categoryKeys.all, promotionKeys.all],
  toParams: (query: ProductListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const useProductList = productHooks.useList;

// Все продукты категории и её подкатегорий по порядку
export const useCategoryProducts = (categoryId: string) =>
  useQuery({
    queryKey: productKeys.extra("category", categoryId),
    queryFn: ({ signal }) =>
      loadAllPages((page) =>
        productApi.list(
          { filters: { search: "", status: "all", categoryId }, sort: { key: "position", order: "asc" }, ...page },
          signal,
        ),
      ),
  });

export const useProduct = productHooks.useDetail;

export const useProductMetrics = () =>
  useQuery({
    queryKey: productKeys.extra("metrics"),
    queryFn: productApi.metrics,
  });
