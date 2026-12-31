import { ReviewStatus, reviewDictionary, type Review } from "@/entities/review";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { TextCell } from "@/shared/ui/primitives/text-cell";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { ReviewCell } from "../ui/review-cell";

const column = createResourceColumnHelper<Review>();

// Колонку выбора фабрика таблицы добавляет сама
export const REVIEW_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 190px 120px 110px";

export const REVIEW_TABLE_MIN_WIDTH = 695;

// Телефон: только отзыв и статус, таблица помещается без прокрутки
export const REVIEW_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const REVIEW_MOBILE_MIN_WIDTH = 0;

export const REVIEW_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  contact: { desktopOnly: true },
};

export const createReviewColumns = (locale: Locale) => {
  const standard = createStandardColumns<Review>(locale);
  const { fields } = commonDictionary[locale];
  const dictionary = reviewDictionary[locale];

  return [
    column.display({ id: "review", header: dictionary.reviewColumn, cell: ({ row }) => <ReviewCell review={row.original} /> }),
    column.display({ id: "contact", header: dictionary.contact, cell: ({ row }) => <TextCell>{row.original.contact ?? ""}</TextCell> }),
    column.display({
      id: "status",
      header: fields.status,
      cell: ({ row }) => <ReviewStatus status={row.original.status} />,
    }),
    standard.date("createdAt", (review) => review.createdAt),
  ];
};
