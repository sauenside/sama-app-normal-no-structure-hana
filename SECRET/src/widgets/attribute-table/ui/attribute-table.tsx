"use client";

import { useMemo } from "react";
import { Tags } from "lucide-react";
import {
  attributeDictionary,
  useAttributeList,
  useAttributeMetrics,
  type AttributeListItem,
} from "@/entities/attribute";
import { toSelectedAttribute, useAttributeSelection } from "@/features/attribute-bulk-actions";
import { useAttributeFiltersStore } from "@/features/attribute-filter";
import { CreateAttributeButton } from "@/features/attribute-form";
import { useAttributeSortStore } from "@/features/attribute-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  createAttributeColumns,
  ATTRIBUTE_COLUMNS_TEMPLATE,
  ATTRIBUTE_COLUMN_LAYOUT,
  ATTRIBUTE_MOBILE_COLUMNS_TEMPLATE,
  ATTRIBUTE_MOBILE_MIN_WIDTH,
  ATTRIBUTE_TABLE_MIN_WIDTH,
} from "../model/attribute.columns";

const AttributeDataTable = createResourceTable({
  createColumns: createAttributeColumns,
  columnsTemplate: ATTRIBUTE_COLUMNS_TEMPLATE,
  minWidth: ATTRIBUTE_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: ATTRIBUTE_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: ATTRIBUTE_MOBILE_MIN_WIDTH,
  layout: ATTRIBUTE_COLUMN_LAYOUT,
  getRowId: (attribute: AttributeListItem) => attribute.id,
  emptyIcon: <Tags size={ICON_SIZE.extraLarge} />,
  dictionary: attributeDictionary,
  selection: {
    useStore: useAttributeSelection,
    toItem: toSelectedAttribute,
  },
});

export const AttributeTable = () => {
  const dictionary = useDictionary(attributeDictionary);
  const filters = useAttributeFiltersStore.useValue();
  const sort = useAttributeSortStore.useValue();
  const resetAll = useAttributeFiltersStore((state) => state.resetAll);
  const list = useAttributeList({ filters, sort });
  const { data: metrics } = useAttributeMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <AttributeDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      createAction={<CreateAttributeButton label={dictionary.create} />}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};
