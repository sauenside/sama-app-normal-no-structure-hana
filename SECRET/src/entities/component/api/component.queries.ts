import { useQuery } from "@tanstack/react-query";
import { productKeys } from "@/entities/product/@x/component";
import { createResourceHooks } from "@/shared/api/factories";
import { componentApi, type ComponentListQuery } from "./component.api";
import { componentKeys } from "./component.keys";

const PAGE_SIZE = 20;

export const componentHooks = createResourceHooks({
  keys: componentKeys,
  api: componentApi,
  relatedKeys: [productKeys.all],
  toParams: (query: ComponentListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const useComponentList = componentHooks.useList;

export const useComponent = componentHooks.useDetail;

export const useComponentMetrics = () =>
  useQuery({
    queryKey: componentKeys.extra("metrics"),
    queryFn: componentApi.metrics,
  });

// Все компоненты сразу: для выбора в варианте модификатора и в составе продукта
export const useComponentOptions = () =>
  useQuery({
    queryKey: componentKeys.extra("options"),
    queryFn: componentApi.options,
  });
