"use client";

import { useMemo } from "react";
import { BadgeCheck } from "lucide-react";
import { labelDictionary, useLabelList, useLabelMetrics, type Label } from "@/entities/label";
import { toSelectedLabel, useLabelSelection } from "@/features/label-bulk-actions";
import { useLabelFiltersStore } from "@/features/label-filter";
import { CreateLabelButton } from "@/features/label-form";
import { useLabelSortStore } from "@/features/label-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  createLabelColumns,
  LABEL_COLUMNS_TEMPLATE,
  LABEL_COLUMN_LAYOUT,
  LABEL_MOBILE_COLUMNS_TEMPLATE,
  LABEL_MOBILE_MIN_WIDTH,
  LABEL_TABLE_MIN_WIDTH,
} from "../model/label.columns";

const LabelDataTable = createResourceTable({
  createColumns: createLabelColumns,
  columnsTemplate: LABEL_COLUMNS_TEMPLATE,
  minWidth: LABEL_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: LABEL_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: LABEL_MOBILE_MIN_WIDTH,
  layout: LABEL_COLUMN_LAYOUT,
  getRowId: (label: Label) => label.id,
  emptyIcon: <BadgeCheck size={ICON_SIZE.extraLarge} />,
  dictionary: labelDictionary,
  selection: {
    useStore: useLabelSelection,
    toItem: toSelectedLabel,
  },
});

export const LabelTable = () => {
  const dictionary = useDictionary(labelDictionary);
  const filters = useLabelFiltersStore.useValue();
  const sort = useLabelSortStore.useValue();
  const resetAll = useLabelFiltersStore((state) => state.resetAll);
  const list = useLabelList({ filters, sort });
  const { data: metrics } = useLabelMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <LabelDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      createAction={<CreateLabelButton label={dictionary.create} />}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};
