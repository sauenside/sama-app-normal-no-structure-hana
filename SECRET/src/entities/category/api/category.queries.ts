import { useQuery } from "@tanstack/react-query";
import { attributeKeys } from "@/entities/attribute/@x/category";
import { productKeys } from "@/entities/product/@x/category";
import { loadAllPages } from "@/shared/api/client";
import { createResourceHooks } from "@/shared/api/factories";
import { toCategoryOptions } from "../model/tree";
import { resolveCategoryView, categoryApi, type CategoryListQuery, type CategoryView } from "./category.api";
import { categoryKeys } from "./category.keys";

// Размер порции: в дереве — корневые вместе со всеми подкатегориями, в плоском списке — строки
const PAGE_SIZE = { tree: 10, flat: 20 } as const;

export const categoryHooks = createResourceHooks({
  keys: categoryKeys,
  api: categoryApi,
  relatedKeys: [attributeKeys.all, productKeys.all],
  toParams: (query: CategoryListQuery, cursor) => {
    const view = resolveCategoryView(query.filters);
    return { ...query, view, cursor, limit: PAGE_SIZE[view] };
  },
});

export const useCategoryList = (query: CategoryListQuery) => {
  const list = categoryHooks.useList(query);
  // Вид — у строк на экране, а не у запроса: пока идёт новый поиск, показаны прежние строки.
  // children сервер присылает только в дереве
  const isTree = list.data?.pages.some((page) => page.items.some((item) => item.children));
  const view: CategoryView = isTree ? "tree" : "flat";

  return { ...list, view };
};

export const useCategory = categoryHooks.useDetail;

export const useCategoryMetrics = () =>
  useQuery({
    queryKey: categoryKeys.extra("metrics"),
    queryFn: categoryApi.metrics,
  });

// Всё дерево в том порядке, в каком его видят покупатели
const TREE_QUERY: CategoryListQuery = {
  filters: { search: "", status: "all", parentId: "all", mediaType: "all", products: "all" },
  sort: { key: "position", order: "asc" },
};

export const useCategoryTree = () =>
  useQuery({
    queryKey: categoryKeys.extra("tree"),
    queryFn: ({ signal }) =>
      loadAllPages((page) => categoryApi.list({ ...TREE_QUERY, ...page, view: "tree" }, signal)),
  });

const ROOTS_QUERY = {
  queryKey: categoryKeys.extra("roots"),
  queryFn: categoryApi.roots,
};

export const useCategoryRoots = () => useQuery(ROOTS_QUERY);

// Те же данные одним списком с подкатегориями
export const useCategoryOptions = () => useQuery({ ...ROOTS_QUERY, select: toCategoryOptions });
