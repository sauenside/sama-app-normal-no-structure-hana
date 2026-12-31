import { useQuery } from "@tanstack/react-query";
import { componentKeys } from "@/entities/component/@x/modifier";
import { productKeys } from "@/entities/product/@x/modifier";
import { createResourceHooks } from "@/shared/api/factories";
import { modifierApi, type ModifierListQuery } from "./modifier.api";
import { modifierKeys } from "./modifier.keys";

const PAGE_SIZE = 20;

export const modifierHooks = createResourceHooks({
  keys: modifierKeys,
  api: modifierApi,
  relatedKeys: [componentKeys.all, productKeys.all],
  toParams: (query: ModifierListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const useModifierList = modifierHooks.useList;

export const useModifier = modifierHooks.useDetail;

export const useModifierMetrics = () =>
  useQuery({
    queryKey: modifierKeys.extra("metrics"),
    queryFn: modifierApi.metrics,
  });

// Все модификаторы сразу: для выбора в форме продукта
export const useModifierChoices = () =>
  useQuery({
    queryKey: modifierKeys.extra("choices"),
    queryFn: modifierApi.choices,
  });
