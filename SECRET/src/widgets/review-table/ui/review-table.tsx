"use client";

import { useMemo } from "react";
import { MessageSquare } from "lucide-react";
import { reviewDictionary, useReviewList, useReviewMetrics, type Review } from "@/entities/review";
import { toSelectedReview, useReviewSelection } from "@/features/review-bulk-actions";
import { useReviewFiltersStore } from "@/features/review-filter";
import { useReviewSortStore } from "@/features/review-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  createReviewColumns,
  REVIEW_COLUMNS_TEMPLATE,
  REVIEW_COLUMN_LAYOUT,
  REVIEW_MOBILE_COLUMNS_TEMPLATE,
  REVIEW_MOBILE_MIN_WIDTH,
  REVIEW_TABLE_MIN_WIDTH,
} from "../model/review.columns";

const ReviewDataTable = createResourceTable({
  createColumns: createReviewColumns,
  columnsTemplate: REVIEW_COLUMNS_TEMPLATE,
  minWidth: REVIEW_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: REVIEW_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: REVIEW_MOBILE_MIN_WIDTH,
  layout: REVIEW_COLUMN_LAYOUT,
  getRowId: (review: Review) => review.id,
  emptyIcon: <MessageSquare size={ICON_SIZE.extraLarge} />,
  dictionary: reviewDictionary,
  selection: {
    useStore: useReviewSelection,
    toItem: toSelectedReview,
  },
});

export const ReviewTable = () => {
  const filters = useReviewFiltersStore.useValue();
  const sort = useReviewSortStore.useValue();
  const resetAll = useReviewFiltersStore((state) => state.resetAll);
  const list = useReviewList({ filters, sort });
  const { data: metrics } = useReviewMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <ReviewDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};
