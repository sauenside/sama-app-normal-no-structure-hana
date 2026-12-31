"use client";

import { useMemo } from "react";
import { ListPlus } from "lucide-react";
import { modifierDictionary, useModifierList, useModifierMetrics, type ModifierListItem } from "@/entities/modifier";
import { toSelectedModifier, useModifierSelection } from "@/features/modifier-bulk-actions";
import { useModifierFiltersStore } from "@/features/modifier-filter";
import { CreateModifierButton } from "@/features/modifier-form";
import { useModifierSortStore } from "@/features/modifier-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  createModifierColumns,
  MODIFIER_COLUMNS_TEMPLATE,
  MODIFIER_COLUMN_LAYOUT,
  MODIFIER_MOBILE_COLUMNS_TEMPLATE,
  MODIFIER_MOBILE_MIN_WIDTH,
  MODIFIER_TABLE_MIN_WIDTH,
} from "../model/modifier.columns";

const ModifierDataTable = createResourceTable({
  createColumns: createModifierColumns,
  columnsTemplate: MODIFIER_COLUMNS_TEMPLATE,
  minWidth: MODIFIER_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: MODIFIER_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: MODIFIER_MOBILE_MIN_WIDTH,
  layout: MODIFIER_COLUMN_LAYOUT,
  getRowId: (modifier: ModifierListItem) => modifier.id,
  emptyIcon: <ListPlus size={ICON_SIZE.extraLarge} />,
  dictionary: modifierDictionary,
  selection: {
    useStore: useModifierSelection,
    toItem: toSelectedModifier,
  },
});

export const ModifierTable = () => {
  const dictionary = useDictionary(modifierDictionary);
  const filters = useModifierFiltersStore.useValue();
  const sort = useModifierSortStore.useValue();
  const resetAll = useModifierFiltersStore((state) => state.resetAll);
  const list = useModifierList({ filters, sort });
  const { data: metrics } = useModifierMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <ModifierDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      createAction={<CreateModifierButton label={dictionary.create} />}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};
