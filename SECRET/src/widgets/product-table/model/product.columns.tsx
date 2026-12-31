import { categoryPathLabel, isCategoryVisible } from "@/entities/category";
import { ProductPrice, productDictionary, type ProductListItem } from "@/entities/product";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";

const column = createResourceColumnHelper<ProductListItem>();

// Колонку выбора фабрика таблицы добавляет сама
export const PRODUCT_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 190px 160px 150px 85px 110px";

export const PRODUCT_TABLE_MIN_WIDTH = 955;

// Телефон: только название и статус, таблица помещается без прокрутки
export const PRODUCT_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const PRODUCT_MOBILE_MIN_WIDTH = 0;

export const PRODUCT_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  category: { desktopOnly: true },
  price: { desktopOnly: true },
};

export const createProductColumns = (locale: Locale) => {
  const standard = createStandardColumns<ProductListItem>(locale);
  const { fields } = commonDictionary[locale];
  const dictionary = productDictionary[locale];

  return [
    column.display({ id: "name", header: fields.name, cell: ({ row }) => <NameCell product={row.original} /> }),
    column.display({ id: "category", header: dictionary.category, cell: ({ row }) => categoryPathLabel(row.original.category, locale) }),
    column.display({
      id: "price",
      header: dictionary.price,
      cell: ({ row }) => <ProductPrice product={row.original} />,
    }),
    standard.status((product) => ({ item: product, parent: { isEnabled: isCategoryVisible(product.category) } }), {
      labels: dictionary.statuses,
      hiddenByParentNote: dictionary.hiddenByCategory,
    }),
    standard.position((product) => product.position),
    standard.date("updatedAt", (product) => product.updatedAt),
  ];
};
