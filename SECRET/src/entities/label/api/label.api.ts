import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import type { DisplayStatusValue } from "@/shared/lib/visibility";
import {
  labelMetricsSchema,
  labelOptionSchema,
  labelPageSchema,
  labelSchema,
  type Label,
  type LabelInput,
  type LabelMetrics,
  type LabelOption,
  type LabelPage,
} from "../model/schemas";

export type LabelFilters = {
  search: string;
  status: "all" | DisplayStatusValue;
};

export type LabelSortKey = "position" | "name" | "updatedAt" | "createdAt";

type LabelSort = SortValue<LabelSortKey>;

export type LabelListQuery = {
  filters: LabelFilters;
  sort: LabelSort;
};

type LabelListParams = LabelListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика и список для выбора
export type LabelApi = ResourceApi<Label, LabelPage, LabelInput, LabelListParams> & {
  metrics: () => Promise<LabelMetrics>;
  options: () => Promise<LabelOption[]>;
};

const PATH = "/labels";

export const labelApi: LabelApi = {
  ...createResourceApi<Label, LabelPage, LabelInput, LabelListParams>({
    path: PATH,
    itemSchema: labelSchema,
    pageSchema: labelPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      isEnabled: filters.status === "all" ? undefined : filters.status === "visible",
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => labelMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
  options: async () => labelOptionSchema.array().parse((await http.get(`${PATH}/options`)).data),
};
