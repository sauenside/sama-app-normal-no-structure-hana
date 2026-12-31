import { useQuery } from "@tanstack/react-query";
import { createResourceHooks } from "@/shared/api/factories";
import { reviewApi, type ReviewListQuery } from "./review.api";
import { reviewKeys } from "./review.keys";

const PAGE_SIZE = 20;

export const reviewHooks = createResourceHooks({
  keys: reviewKeys,
  api: reviewApi,
  toParams: (query: ReviewListQuery, cursor) => ({ ...query, cursor, limit: PAGE_SIZE }),
});

export const useReviewList = reviewHooks.useList;

export const useReview = reviewHooks.useDetail;

export const useReviewMetrics = () =>
  useQuery({
    queryKey: reviewKeys.extra("metrics"),
    queryFn: reviewApi.metrics,
  });
