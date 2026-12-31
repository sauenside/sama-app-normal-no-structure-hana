"use client";

import { useMemo } from "react";
import { Newspaper } from "lucide-react";
import { postDictionary, usePostList, usePostMetrics, type PostListItem } from "@/entities/post";
import { toSelectedPost, usePostSelection } from "@/features/post-bulk-actions";
import { usePostFiltersStore } from "@/features/post-filter";
import { CreatePostButton } from "@/features/post-form";
import { usePostSortStore } from "@/features/post-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  createPostColumns,
  POST_COLUMNS_TEMPLATE,
  POST_COLUMN_LAYOUT,
  POST_MOBILE_COLUMNS_TEMPLATE,
  POST_MOBILE_MIN_WIDTH,
  POST_TABLE_MIN_WIDTH,
} from "../model/post.columns";

const PostDataTable = createResourceTable({
  createColumns: createPostColumns,
  columnsTemplate: POST_COLUMNS_TEMPLATE,
  minWidth: POST_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: POST_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: POST_MOBILE_MIN_WIDTH,
  layout: POST_COLUMN_LAYOUT,
  getRowId: (post: PostListItem) => post.id,
  emptyIcon: <Newspaper size={ICON_SIZE.extraLarge} />,
  dictionary: postDictionary,
  selection: {
    useStore: usePostSelection,
    toItem: toSelectedPost,
  },
});

export const PostTable = () => {
  const dictionary = useDictionary(postDictionary);
  const filters = usePostFiltersStore.useValue();
  const sort = usePostSortStore.useValue();
  const resetAll = usePostFiltersStore((state) => state.resetAll);
  const list = usePostList({ filters, sort });
  const { data: metrics } = usePostMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <PostDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      createAction={<CreatePostButton label={dictionary.create} />}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};
