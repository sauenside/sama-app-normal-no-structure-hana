import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import { visibilityToFlags, type VisibilityStatus } from "@/shared/lib/visibility";
import {
  modifierChoiceSchema,
  modifierMetricsSchema,
  modifierPageSchema,
  modifierSchema,
  type Modifier,
  type ModifierChoice,
  type ModifierInput,
  type ModifierMetrics,
  type ModifierPage,
} from "../model/schemas";

export type ModifierFilters = {
  search: string;
  status: "all" | VisibilityStatus;
  selection: "all" | "required" | "optional";
};

export type ModifierSortKey = "position" | "name" | "updatedAt" | "createdAt";

type ModifierSort = SortValue<ModifierSortKey>;

export type ModifierListQuery = {
  filters: ModifierFilters;
  sort: ModifierSort;
};

type ModifierListParams = ModifierListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика и список для выбора
export type ModifierApi = ResourceApi<Modifier, ModifierPage, ModifierInput, ModifierListParams> & {
  metrics: () => Promise<ModifierMetrics>;
  choices: () => Promise<ModifierChoice[]>;
};

const PATH = "/modifiers";

export const modifierApi: ModifierApi = {
  ...createResourceApi<Modifier, ModifierPage, ModifierInput, ModifierListParams>({
    path: PATH,
    itemSchema: modifierSchema,
    pageSchema: modifierPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      ...(filters.status === "all" ? {} : visibilityToFlags(filters.status)),
      isRequired: filters.selection === "all" ? undefined : filters.selection === "required",
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => modifierMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
  choices: async () => modifierChoiceSchema.array().parse((await http.get(`${PATH}/options`)).data),
};
