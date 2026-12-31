import type { Business } from "@/entities/business";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { DisplayStatus } from "@/shared/ui/primitives/visibility-status";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { NameCell } from "../ui/name-cell";

const column = createResourceColumnHelper<Business>();

// Колонку выбора фабрика таблицы добавляет сама
export const BUSINESS_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 170px 100px 85px 110px";

export const BUSINESS_TABLE_MIN_WIDTH = 740;

// Телефон: только название и статус, таблица помещается без прокрутки
export const BUSINESS_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const BUSINESS_MOBILE_MIN_WIDTH = 0;

export const BUSINESS_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  phone: { desktopOnly: true },
};

export const createBusinessColumns = (locale: Locale) => {
  const standard = createStandardColumns<Business>(locale);
  const { fields } = commonDictionary[locale];

  return [
    column.display({ id: "name", header: fields.name, cell: ({ row }) => <NameCell business={row.original} /> }),
    column.display({ id: "phone", header: fields.phone, cell: ({ row }) => row.original.phones.at(0) }),
    column.display({
      id: "status",
      header: fields.status,
      cell: ({ row }) => <DisplayStatus isEnabled={row.original.isEnabled} />,
    }),
    standard.position((business) => business.position),
    standard.date("updatedAt", (business) => business.updatedAt),
  ];
};
