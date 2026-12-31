"use client";

import { useMemo } from "react";
import { Briefcase } from "lucide-react";
import { useVacancyList, useVacancyMetrics, vacancyDictionary, type Vacancy } from "@/entities/vacancy";
import { toSelectedVacancy, useVacancySelection } from "@/features/vacancy-bulk-actions";
import { useVacancyFiltersStore } from "@/features/vacancy-filter";
import { CreateVacancyButton } from "@/features/vacancy-form";
import { useVacancySortStore } from "@/features/vacancy-sort";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { createResourceTable } from "@/shared/ui/resource-kit";
import {
  createVacancyColumns,
  VACANCY_COLUMNS_TEMPLATE,
  VACANCY_COLUMN_LAYOUT,
  VACANCY_MOBILE_COLUMNS_TEMPLATE,
  VACANCY_MOBILE_MIN_WIDTH,
  VACANCY_TABLE_MIN_WIDTH,
} from "../model/vacancy.columns";

const VacancyDataTable = createResourceTable({
  createColumns: createVacancyColumns,
  columnsTemplate: VACANCY_COLUMNS_TEMPLATE,
  minWidth: VACANCY_TABLE_MIN_WIDTH,
  mobileColumnsTemplate: VACANCY_MOBILE_COLUMNS_TEMPLATE,
  mobileMinWidth: VACANCY_MOBILE_MIN_WIDTH,
  layout: VACANCY_COLUMN_LAYOUT,
  getRowId: (vacancy: Vacancy) => vacancy.id,
  emptyIcon: <Briefcase size={ICON_SIZE.extraLarge} />,
  dictionary: vacancyDictionary,
  selection: {
    useStore: useVacancySelection,
    toItem: toSelectedVacancy,
  },
});

export const VacancyTable = () => {
  const dictionary = useDictionary(vacancyDictionary);
  const filters = useVacancyFiltersStore.useValue();
  const sort = useVacancySortStore.useValue();
  const resetAll = useVacancyFiltersStore((state) => state.resetAll);
  const list = useVacancyList({ filters, sort });
  const { data: metrics } = useVacancyMetrics();

  const rows = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);

  return (
    <VacancyDataTable
      rows={rows}
      pending={list.isPending || !metrics}
      updating={list.isPlaceholderData}
      emptyKind={metrics?.total === 0 ? "none" : rows.length === 0 ? "not-found" : undefined}
      createAction={<CreateVacancyButton label={dictionary.create} />}
      onReset={resetAll}
      striped
      hasMore={!!list.hasNextPage}
      loadingMore={list.isFetchingNextPage}
      onLoadMore={() => list.fetchNextPage()}
    />
  );
};
