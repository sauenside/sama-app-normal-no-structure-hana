import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import type { DisplayStatusValue } from "@/shared/lib/visibility";
import {
  componentMetricsSchema,
  componentOptionSchema,
  componentPageSchema,
  componentSchema,
  type Component,
  type ComponentInput,
  type ComponentMetrics,
  type ComponentOption,
  type ComponentPage,
} from "../model/schemas";

export type ComponentFilters = {
  search: string;
  status: "all" | DisplayStatusValue;
  allergen: "all" | "yes" | "no";
};

export type ComponentSortKey = "position" | "name" | "updatedAt" | "createdAt";

type ComponentSort = SortValue<ComponentSortKey>;

export type ComponentListQuery = {
  filters: ComponentFilters;
  sort: ComponentSort;
};

type ComponentListParams = ComponentListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика и список для выбора
export type ComponentApi = ResourceApi<Component, ComponentPage, ComponentInput, ComponentListParams> & {
  metrics: () => Promise<ComponentMetrics>;
  options: () => Promise<ComponentOption[]>;
};

const PATH = "/components";

export const componentApi: ComponentApi = {
  ...createResourceApi<Component, ComponentPage, ComponentInput, ComponentListParams>({
    path: PATH,
    itemSchema: componentSchema,
    pageSchema: componentPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      isEnabled: filters.status === "all" ? undefined : filters.status === "visible",
      isAllergen: filters.allergen === "all" ? undefined : filters.allergen === "yes",
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => componentMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
  options: async () => componentOptionSchema.array().parse((await http.get(`${PATH}/options`)).data),
};
