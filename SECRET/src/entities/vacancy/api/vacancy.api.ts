import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import type { DisplayStatusValue } from "@/shared/lib/visibility";
import {
  vacancyMetricsSchema,
  vacancyPageSchema,
  vacancySchema,
  type EmploymentType,
  type Vacancy,
  type VacancyInput,
  type VacancyMetrics,
  type VacancyPage,
} from "../model/schemas";

export type VacancyFilters = {
  search: string;
  status: "all" | DisplayStatusValue;
  employmentType: "all" | EmploymentType;
};

export type VacancySortKey = "position" | "name" | "updatedAt" | "createdAt";

export type VacancyListQuery = {
  filters: VacancyFilters;
  sort: SortValue<VacancySortKey>;
};

type VacancyListParams = VacancyListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика
export type VacancyApi = ResourceApi<Vacancy, VacancyPage, VacancyInput, VacancyListParams> & {
  metrics: () => Promise<VacancyMetrics>;
};

const PATH = "/vacancies";

export const vacancyApi: VacancyApi = {
  ...createResourceApi<Vacancy, VacancyPage, VacancyInput, VacancyListParams>({
    path: PATH,
    itemSchema: vacancySchema,
    pageSchema: vacancyPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      isEnabled: filters.status === "all" ? undefined : filters.status === "visible",
      employmentType: filters.employmentType === "all" ? undefined : filters.employmentType,
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => vacancyMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
};
