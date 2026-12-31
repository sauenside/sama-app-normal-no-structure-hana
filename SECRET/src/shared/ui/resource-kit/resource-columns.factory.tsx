import type { RowData } from "@tanstack/react-table";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { formatDate } from "@/shared/lib/formatters";
import { getVisibility, isHiddenByParent, type Visibility, type VisibilityLabels } from "@/shared/lib/visibility";
import { VisibilityStatus } from "../primitives/visibility-status";
import { createResourceColumnHelper, type ColumnLayout } from "./resource-table.factory";

type StatusSource = {
  item: Visibility;
  // Родитель записи (например, категория продукта), если его скрытие прячет и запись
  parent?: { isEnabled: boolean } | null;
};

type StatusTexts = {
  labels?: VisibilityLabels;
  hiddenByParentNote?: string;
};

// Колонки, одинаковые у всех сущностей: сущность передаёт только, откуда брать значения
export const createStandardColumns = <TRow extends RowData>(locale: Locale) => {
  const column = createResourceColumnHelper<TRow>();
  const { fields, hiddenByParent } = commonDictionary[locale];

  return {
    status: (
      read: (row: TRow) => StatusSource,
      { labels, hiddenByParentNote = hiddenByParent }: StatusTexts = {},
    ) =>
      column.display({
        id: "status",
        header: fields.status,
        cell: ({ row }) => {
          const { item, parent } = read(row.original);
          return (
            <VisibilityStatus
              status={getVisibility(item)}
              labels={labels}
              note={isHiddenByParent(item, parent) ? hiddenByParentNote : undefined}
            />
          );
        },
      }),

    position: (read: (row: TRow) => number) =>
      column.display({ id: "position", header: fields.position, cell: ({ row }) => read(row.original) }),

    date: (id: "updatedAt" | "createdAt", read: (row: TRow) => string) =>
      column.display({
        id,
        header: fields[id],
        cell: ({ row }) => formatDate(read(row.original), locale),
      }),
  };
};

// Раскладка стандартных колонок: числа по правому краю, служебное — приглушённо и только на десктопе
export const STANDARD_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  position: { align: "end", muted: true, desktopOnly: true },
  updatedAt: { muted: true, desktopOnly: true },
  createdAt: { muted: true, desktopOnly: true },
};
