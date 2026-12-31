import { http } from "@/shared/api/client";
import { createResourceApi, type ResourceApi } from "@/shared/api/factories";
import type { SortValue } from "@/shared/lib/stores";
import { visibilityToFlags, type VisibilityStatus } from "@/shared/lib/visibility";
import {
  promotionMetricsSchema,
  promotionPageSchema,
  promotionSchema,
  type DiscountType,
  type Promotion,
  type PromotionInput,
  type PromotionMetrics,
  type PromotionPage,
  type PromotionPhase,
} from "../model/schemas";

export type PromotionFilters = {
  search: string;
  status: "all" | VisibilityStatus;
  phase: "all" | PromotionPhase;
  discountType: "all" | DiscountType;
};

export type PromotionSortKey = "position" | "name" | "startsAt" | "updatedAt" | "createdAt";

type PromotionSort = SortValue<PromotionSortKey>;

export type PromotionListQuery = {
  filters: PromotionFilters;
  sort: PromotionSort;
};

type PromotionListParams = PromotionListQuery & {
  cursor: string | null;
  limit: number;
};

// Общий CRUD из фабрики + статистика
export type PromotionApi = ResourceApi<Promotion, PromotionPage, PromotionInput, PromotionListParams> & {
  metrics: () => Promise<PromotionMetrics>;
};

const PATH = "/promotions";

export const promotionApi: PromotionApi = {
  ...createResourceApi<Promotion, PromotionPage, PromotionInput, PromotionListParams>({
    path: PATH,
    itemSchema: promotionSchema,
    pageSchema: promotionPageSchema,
    toSearchParams: ({ filters, sort, cursor, limit }) => ({
      search: filters.search.trim() || undefined,
      ...(filters.status === "all" ? {} : visibilityToFlags(filters.status)),
      phase: filters.phase === "all" ? undefined : filters.phase,
      discountType: filters.discountType === "all" ? undefined : filters.discountType,
      sortBy: sort.key,
      sortOrder: sort.order,
      cursor: cursor ?? undefined,
      limit,
    }),
  }),
  metrics: async () => promotionMetricsSchema.parse((await http.get(`${PATH}/metrics`)).data),
};
