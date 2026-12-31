"use client";

import { useMemo, type ReactNode } from "react";
import { Search } from "lucide-react";
import { createColumnHelper, tableFeatures, useTable, type ColumnDef, type RowData } from "@tanstack/react-table";
import clsx from "clsx";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import type { Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale, type Dictionaries } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import type { SelectionStore } from "@/shared/lib/stores";
import { Button } from "../controls/button";
import { Checkbox } from "../controls/checkbox";
import { Spinner } from "../primitives/spinner";
import {
  ResourcePageEmpty,
  ResourcePageLoader,
  ResourcePageTable,
  ResourceTable,
  ResourceTableCell,
  ResourceTableRow,
} from "../templates/resource-page";
import "./resource-kit.css";

// Таблице нужны только колонки и строки: сортировка и фильтры считаются на сервере
const resourceTableFeatures = tableFeatures({});

export type ResourceTableFeatures = typeof resourceTableFeatures;

// Помощник для колонок ресурса: column.display({ id, header, cell })
export const createResourceColumnHelper = <TRow extends RowData>() => createColumnHelper<ResourceTableFeatures, TRow>();

export type ColumnLayout = {
  // Скрыть колонку на телефоне; сетку без неё задаёт mobileColumnsTemplate
  desktopOnly?: boolean;
  align?: "start" | "end" | "center";
  muted?: boolean;
  className?: string;
};

type ResourceTableConfig<TRow extends RowData, TSelected extends { id: string }> = {
  createColumns: (locale: Locale) => ColumnDef<ResourceTableFeatures, TRow, any>[];
  // Сетка колонок без колонки выбора — её фабрика добавляет сама
  columnsTemplate: string;
  minWidth: number;
  // На телефоне: сетка только видимых колонок (без колонки выбора) и минимальная ширина
  mobileColumnsTemplate?: string;
  mobileMinWidth?: number;
  layout?: Record<string, ColumnLayout>;
  getRowId: (row: TRow) => string;
  getRowClassName?: (row: TRow) => string | false | undefined;
  // Записей ещё нет вообще: «Категорий пока нет» и подсказка, что делать
  emptyIcon: ReactNode;
  dictionary: Dictionaries<{ empty: { title: string; text: string } }>;
  selection: {
    useStore: SelectionStore<TSelected>;
    // Снимок строки для «Действий»
    toItem: (row: TRow) => TSelected;
  };
};

type ResourceDataTableProps<TRow extends RowData> = {
  rows: TRow[];
  pending: boolean;
  // Идёт новый поиск, а на экране ещё прежние строки: таблица бледнее
  updating: boolean;
  // none — записей ещё нет; not-found — есть, но под поиск и фильтры ничего не подошло
  emptyKind?: "none" | "not-found";
  // Кнопка в пустом состоянии «пока нет», например «Создать категорию»
  createAction?: ReactNode;
  // «Сбросить всё» в состоянии «ничего не найдено»
  onReset?: () => void;
  striped?: boolean;
  className?: string;
  // Что показать в шапке колонки выбора, например «Развернуть все»
  selectHeader?: ReactNode;
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
};

const SELECT_COLUMN_WIDTH = "50px";

export const createResourceTable = <TRow extends RowData, TSelected extends { id: string }>({
  createColumns,
  columnsTemplate,
  minWidth,
  mobileColumnsTemplate,
  mobileMinWidth,
  layout = {},
  getRowId,
  getRowClassName,
  emptyIcon,
  dictionary,
  selection,
}: ResourceTableConfig<TRow, TSelected>) => {
  const column = createResourceColumnHelper<TRow>();

  // Отмечается только кликом точно по кругу: клик по строке ничего не делает
  const SelectCell = ({ row }: { row: TRow }) => {
    const id = getRowId(row);
    const checked = selection.useStore((state) => state.selected.has(id));
    const toggle = selection.useStore((state) => state.toggle);
    return <Checkbox checked={checked} onChange={() => toggle(selection.toItem(row))} />;
  };

  const selectColumn = column.display({
    id: "select",
    header: "",
    cell: ({ row }) => <SelectCell row={row.original} />,
  });

  const cellLayout = (id: string): ColumnLayout => (id === "select" ? { align: "center" } : (layout[id] ?? {}));

  const ResourceDataTable = ({
    rows,
    pending,
    updating,
    emptyKind,
    createAction,
    onReset,
    striped,
    className,
    selectHeader,
    hasMore,
    loadingMore,
    onLoadMore,
  }: ResourceDataTableProps<TRow>) => {
    const locale = useLocale();
    const common = useDictionary(commonDictionary);
    const { empty } = useDictionary(dictionary);
    const selected = selection.useStore((state) => state.selected);
    const columns = useMemo(() => [...createColumns(locale), selectColumn], [locale]);

    const table = useTable({ features: resourceTableFeatures, columns, data: rows, getRowId });

    // Прежних строк нет: показываем загрузку, а не «ничего не найдено» от прошлого поиска
    if (pending || (updating && rows.length === 0)) {
      return (
        <ResourcePageTable
          empty={
            <div className="resource-table-pending">
              <Spinner size={ICON_SIZE.large} />
            </div>
          }
        />
      );
    }

    if (emptyKind === "none") {
      return <ResourcePageTable empty={<ResourcePageEmpty icon={emptyIcon} {...empty} action={createAction} />} />;
    }

    if (emptyKind === "not-found") {
      return (
        <ResourcePageTable
          empty={
            <ResourcePageEmpty
              icon={<Search size={ICON_SIZE.extraLarge} />}
              title={common.notFound}
              text={common.table.notFoundHint}
              action={onReset && <Button onClick={onReset}>{common.table.reset}</Button>}
            />
          }
        />
      );
    }

    return (
      <ResourcePageTable>
        <ResourceTable
          columns={`${columnsTemplate} ${SELECT_COLUMN_WIDTH}`}
          minWidth={minWidth}
          mobileColumns={mobileColumnsTemplate && `${mobileColumnsTemplate} ${SELECT_COLUMN_WIDTH}`}
          mobileMinWidth={mobileMinWidth}
          striped={striped}
          updating={updating}
          className={className}
        >
          {table.getHeaderGroups().map((group) => (
            <ResourceTableRow key={group.id} header>
              {group.headers.map((header) => (
                <ResourceTableCell key={header.id} {...cellLayout(header.column.id)}>
                  {header.column.id === "select" ? (
                    selectHeader
                  ) : typeof header.column.columnDef.header === "string" ? (
                    formatText(header.column.columnDef.header, TEXT_CASE.label)
                  ) : (
                    <table.FlexRender header={header} />
                  )}
                </ResourceTableCell>
              ))}
            </ResourceTableRow>
          ))}

          {table.getRowModel().rows.map((row) => (
            <ResourceTableRow
              key={row.id}
              className={clsx(getRowClassName?.(row.original), selected.has(row.id) && "is-checked")}
            >
              {row.getAllCells().map((cell) => (
                <ResourceTableCell key={cell.id} {...cellLayout(cell.column.id)}>
                  <table.FlexRender cell={cell} />
                </ResourceTableCell>
              ))}
            </ResourceTableRow>
          ))}
        </ResourceTable>

        <ResourcePageLoader hasMore={hasMore} loading={loadingMore} onLoadMore={onLoadMore} />
      </ResourcePageTable>
    );
  };

  return ResourceDataTable;
};
