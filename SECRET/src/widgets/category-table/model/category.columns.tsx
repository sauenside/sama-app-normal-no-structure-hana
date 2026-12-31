import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { formatNumber } from "@/shared/lib/formatters";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";
import type { CategoryRow } from "./use-category-rows";

const column = createResourceColumnHelper<CategoryRow>();

// Колонку выбора фабрика таблицы добавляет сама
export const CATEGORY_COLUMNS_TEMPLATE = "minmax(300px, 1fr) 160px 90px 85px 110px";

export const CATEGORY_TABLE_MIN_WIDTH = 820;

// Телефон: только название и статус — позиция, дата и продукты скрыты, таблица помещается без прокрутки
export const CATEGORY_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const CATEGORY_MOBILE_MIN_WIDTH = 0;

export const CATEGORY_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  name: { className: "tree-cell" },
  products: { align: "end", desktopOnly: true },
};

export const createCategoryColumns = (locale: Locale) => {
  const standard = createStandardColumns<CategoryRow>(locale);
  const { fields, pages } = commonDictionary[locale];

  return [
    column.display({
      id: "name",
      header: fields.name,
      cell: ({ row }) => <NameCell row={row.original} />,
    }),
    standard.status(({ category, parent }) => ({ item: category, parent })),
    column.display({
      id: "products",
      header: pages.products,
      cell: ({ row }) => formatNumber(row.original.category.productsCount, locale),
    }),
    standard.position(({ category }) => category.position),
    standard.date("updatedAt", ({ category }) => category.updatedAt),
  ];
};
