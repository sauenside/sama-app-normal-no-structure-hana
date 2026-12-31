import { attributeDictionary, type AttributeListItem } from "@/entities/attribute";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import { usageLabel } from "@/shared/lib/localized";
import { DisplayStatus } from "@/shared/ui/primitives/visibility-status";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";
import { ValuesCell } from "../ui/values-cell";

const column = createResourceColumnHelper<AttributeListItem>();

// Колонку выбора фабрика таблицы добавляет сама
export const ATTRIBUTE_COLUMNS_TEMPLATE = "minmax(170px, 1fr) 115px 190px 160px 70px 100px 85px";

export const ATTRIBUTE_TABLE_MIN_WIDTH = 940;

// Телефон: только название и статус, таблица помещается без прокрутки
export const ATTRIBUTE_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const ATTRIBUTE_MOBILE_MIN_WIDTH = 0;

export const ATTRIBUTE_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  type: { desktopOnly: true },
  values: { desktopOnly: true },
  categories: { desktopOnly: true },
  filterable: { muted: true, desktopOnly: true },
};

export const createAttributeColumns = (locale: Locale) => {
  const standard = createStandardColumns<AttributeListItem>(locale);
  const { fields, pages, no, yes } = commonDictionary[locale];
  const dictionary = attributeDictionary[locale];

  return [
    column.display({ id: "name", header: fields.name, cell: ({ row }) => <NameCell attribute={row.original} /> }),
    column.display({
      id: "type",
      header: dictionary.filter.type,
      cell: ({ row }) => formatText(dictionary.types[row.original.type], TEXT_CASE.label),
    }),
    column.display({ id: "values", header: dictionary.values, cell: ({ row }) => <ValuesCell attribute={row.original} /> }),
    column.display({ id: "categories", header: pages.categories, cell: ({ row }) => usageLabel(row.original.categories, locale) }),
    column.display({
      id: "filterable",
      header: dictionary.filter.filterableColumn,
      cell: ({ row }) => formatText(row.original.isFilterable ? yes : no, TEXT_CASE.label),
    }),
    column.display({
      id: "status",
      header: fields.status,
      cell: ({ row }) => <DisplayStatus isEnabled={row.original.isEnabled} />,
    }),
    standard.position((attribute) => attribute.position),
  ];
};
