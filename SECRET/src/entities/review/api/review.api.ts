import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import {
  reviewMetricsSchema,
  reviewPageSchema,
  reviewSchema,
  type Review,
  type ReviewInput,
  type ReviewMetrics,
  type ReviewPage,
  type ReviewStatus,
  type ReviewStatusPatch,
  type ReviewType,
} from "../model/schemas";

export type ReviewFilters = {
  search: string;
  type: "all" | ReviewType;
  status: "all" | ReviewStatus;
  rating: "all" | "5" | "4" | "3" | "2" | "1";
};

export type ReviewSortKey = "createdAt" | "rating" | "updatedAt";

export type ReviewListQuery = {
  filters: ReviewFilters;
  sort: SortValue<ReviewSortKey>;
};

type ReviewListParams = ReviewListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика. Массово меняется статус, а не видимость
export type ReviewApi = ResourceApi<Review, ReviewPage, ReviewInput, ReviewListParams, ReviewStatusPatch> & {
  metrics: () => Promise<ReviewMetrics>;
};

const PATH = "/reviews";

export const reviewApi: ReviewApi = {
  ...createResourceApi<Review, ReviewPage, ReviewInput, ReviewListParams, ReviewStatusPatch>({
    path: PATH,
    itemSchema: reviewSchema,
    pageSchema: reviewPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      type: filters.type === "all" ? undefined : filters.type,
      status: filters.status === "all" ? undefined : filters.status,
      rating: filters.rating === "all" ? undefined : filters.rating,
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => reviewMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
};
