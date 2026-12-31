import { useQuery } from "@tanstack/react-query";
import { productKeys } from "@/entities/product/@x/label";
import { createResourceHooks } from "@/shared/api/factories";
import { labelApi, type LabelListQuery } from "./label.api";
import { labelKeys } from "./label.keys";

const PAGE_SIZE = 20;

export const labelHooks = createResourceHooks({
  keys: labelKeys,
  api: labelApi,
  relatedKeys: [productKeys.all],
  toParams: (query: LabelListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const useLabelList = labelHooks.useList;

export const useLabel = labelHooks.useDetail;

export const useLabelMetrics = () =>
  useQuery({
    queryKey: labelKeys.extra("metrics"),
    queryFn: labelApi.metrics,
  });

// Все метки сразу: для выбора в форме продукта
export const useLabelOptions = () =>
  useQuery({
    queryKey: labelKeys.extra("options"),
    queryFn: labelApi.options,
  });
