"use client";

import { Layers, Layers2, FolderOpen } from "lucide-react";
import { categoryDictionary, useCategoryList, useCategoryMetrics } from "@/entities/category";
import { toSelectedCategory, useCategorySelection } from "@/features/category-bulk-actions";
import { useCategoryFiltersStore } from "@/features/category-filter";
import { useCategorySortStore } from "@/features/category-sort";
import { CreateCategoryButton } from "@/features/category-form";
import { ICON_SIZE } from "@/shared/config/icon";
import clsx from "clsx";
import { useDictionary } from "@/shared/i18n";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  createCategoryColumns,
  CATEGORY_COLUMNS_TEMPLATE,
  CATEGORY_COLUMN_LAYOUT,
  CATEGORY_MOBILE_COLUMNS_TEMPLATE,
  CATEGORY_MOBILE_MIN_WIDTH,
  CATEGORY_TABLE_MIN_WIDTH,
} from "../model/category.columns";
import { useCategoryRows, type CategoryRow } from "../model/use-category-rows";
import "./category-table.css";

const CategoryDataTable = createResourceTable({
  createColumns: createCategoryColumns,
  columnsTemplate: CATEGORY_COLUMNS_TEMPLATE,
  minWidth: CATEGORY_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: CATEGORY_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: CATEGORY_MOBILE_MIN_WIDTH,
  layout: CATEGORY_COLUMN_LAYOUT,
  getRowId: (row: CategoryRow) => row.category.id,
  getRowClassName: ({ kind, isOpen, isLast }) =>
    clsx("tree-row", `tree-row-${kind}`, isOpen && "is-open", isLast && "is-last"),
  emptyIcon: <FolderOpen size={ICON_SIZE.extraLarge} />,
  dictionary: categoryDictionary,
  selection: {
    useStore: useCategorySelection,
    toItem: (row) => toSelectedCategory(row.category),
  },
});

export const CategoryTable = () => {
  const dictionary = useDictionary(categoryDictionary);
  const filters = useCategoryFiltersStore.useValue();
  const sort = useCategorySortStore.useValue();
  const resetAll = useCategoryFiltersStore((state) => state.resetAll);
  const list = useCategoryList({ filters, sort });
  const { data: metrics } = useCategoryMetrics();

  const { rows, allExpanded, canExpand, toggleAll } = useCategoryRows(list.data?.pages, list.view);
  const isTree = list.view === "tree";

  const emptyKind = metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined;

  return (
    <CategoryDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={emptyKind}
      createAction={<CreateCategoryButton label={dictionary.create} />}
      onReset={resetAll}
      striped={!isTree}
      className={clsx("tree-table", isTree && "is-tree")}
      selectHeader={
        isTree && (
          <IconButton size="sm" disabled={!canExpand} onClick={toggleAll}>
            {allExpanded ? <Layers2 size={ICON_SIZE.medium} /> : <Layers size={ICON_SIZE.medium} />}
          </IconButton>
        )
      }
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};
