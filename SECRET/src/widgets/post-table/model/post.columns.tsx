import { postDictionary, type PostListItem } from "@/entities/post";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { DisplayStatus } from "@/shared/ui/primitives/visibility-status";
import {
  STANDARD_COLUMN_LAYOUT,
  createResourceColumnHelper,
  createStandardColumns,
  type ColumnLayout,
} from "@/shared/ui/resource-kit";
import { PlaceCell } from "../ui/place-cell";
import { TitleCell } from "../ui/title-cell";

const column = createResourceColumnHelper<PostListItem>();

// Колонку выбора фабрика таблицы добавляет сама
export const POST_COLUMNS_TEMPLATE = "minmax(200px, 1fr) 190px 100px 110px";

export const POST_TABLE_MIN_WIDTH = 675;

// Телефон: только заголовок и статус, таблица помещается без прокрутки
export const POST_MOBILE_COLUMNS_TEMPLATE = "minmax(0px, 1fr) auto";

export const POST_MOBILE_MIN_WIDTH = 0;

export const POST_COLUMN_LAYOUT: Record<string, ColumnLayout> = {
  ...STANDARD_COLUMN_LAYOUT,
  place: { desktopOnly: true },
};

export const createPostColumns = (locale: Locale) => {
  const standard = createStandardColumns<PostListItem>(locale);
  const { fields } = commonDictionary[locale];
  const dictionary = postDictionary[locale];

  return [
    column.display({ id: "title", header: dictionary.title, cell: ({ row }) => <TitleCell post={row.original} /> }),
    column.display({ id: "place", header: dictionary.place, cell: ({ row }) => <PlaceCell post={row.original} /> }),
    column.display({
      id: "status",
      header: fields.status,
      cell: ({ row }) => <DisplayStatus isEnabled={row.original.isEnabled} />,
    }),
    standard.date("updatedAt", (post) => post.updatedAt),
  ];
};
