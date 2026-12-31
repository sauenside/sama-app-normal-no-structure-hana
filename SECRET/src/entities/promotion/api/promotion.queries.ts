import { useQuery } from "@tanstack/react-query";
import { productKeys } from "@/entities/product/@x/promotion";
import { createResourceHooks } from "@/shared/api/factories";
import { promotionApi, type PromotionListQuery } from "./promotion.api";
import { promotionKeys } from "./promotion.keys";

const PAGE_SIZE = 20;

export const promotionHooks = createResourceHooks({
  keys: promotionKeys,
  api: promotionApi,
  relatedKeys: [productKeys.all],
  toParams: (query: PromotionListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const usePromotionList = promotionHooks.useList;

export const usePromotion = promotionHooks.useDetail;

export const usePromotionMetrics = () =>
  useQuery({
    queryKey: promotionKeys.extra("metrics"),
    queryFn: promotionApi.metrics,
  });
