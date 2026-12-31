import { useQuery } from "@tanstack/react-query";
import { categoryKeys } from "@/entities/category/@x/attribute";
import { productKeys } from "@/entities/product/@x/attribute";
import { createResourceHooks } from "@/shared/api/factories";
import { attributeApi, type AttributeListQuery } from "./attribute.api";
import { attributeKeys } from "./attribute.keys";

const PAGE_SIZE = 20;

export const attributeHooks = createResourceHooks({
  keys: attributeKeys,
  api: attributeApi,
  relatedKeys: [categoryKeys.all, productKeys.all],
  toParams: (query: AttributeListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const useAttributeList = attributeHooks.useList;

export const useAttribute = attributeHooks.useDetail;

export const useAttributeMetrics = () =>
  useQuery({
    queryKey: attributeKeys.extra("metrics"),
    queryFn: attributeApi.metrics,
  });

// Все атрибуты сразу: для выбора в формах категории и продукта
export const useAttributeOptions = () =>
  useQuery({
    queryKey: attributeKeys.extra("options"),
    queryFn: attributeApi.options,
  });
