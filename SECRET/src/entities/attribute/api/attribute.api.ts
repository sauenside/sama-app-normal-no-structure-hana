import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import type { DisplayStatusValue } from "@/shared/lib/visibility";
import {
  attributeMetricsSchema,
  attributeOptionSchema,
  attributePageSchema,
  attributeSchema,
  type Attribute,
  type AttributeInput,
  type AttributeMetrics,
  type AttributeOption,
  type AttributePage,
  type AttributeType,
} from "../model/schemas";

export type AttributeFilters = {
  search: string;
  status: "all" | DisplayStatusValue;
  type: "all" | AttributeType;
  filterable: "all" | "yes" | "no";
};

export type AttributeSortKey = "position" | "name" | "updatedAt" | "createdAt";

type AttributeSort = SortValue<AttributeSortKey>;

export type AttributeListQuery = {
  filters: AttributeFilters;
  sort: AttributeSort;
};

type AttributeListParams = AttributeListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика и список для выбора
export type AttributeApi = ResourceApi<Attribute, AttributePage, AttributeInput, AttributeListParams> & {
  metrics: () => Promise<AttributeMetrics>;
  options: () => Promise<AttributeOption[]>;
};

const PATH = "/attributes";

export const attributeApi: AttributeApi = {
  ...createResourceApi<Attribute, AttributePage, AttributeInput, AttributeListParams>({
    path: PATH,
    itemSchema: attributeSchema,
    pageSchema: attributePageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      isEnabled: filters.status === "all" ? undefined : filters.status === "visible",
      type: filters.type === "all" ? undefined : filters.type,
      isFilterable: filters.filterable === "all" ? undefined : filters.filterable === "yes",
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => attributeMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
  options: async () => attributeOptionSchema.array().parse((await http.get(`${PATH}/options`)).data),
};
