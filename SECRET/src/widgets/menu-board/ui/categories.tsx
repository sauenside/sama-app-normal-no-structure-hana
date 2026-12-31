"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { CategoryMedia, type CategoryListItem } from "@/entities/category";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { useDragSort } from "@/shared/lib/hooks";
import { displayName } from "@/shared/lib/localized";
import { getVisibility } from "@/shared/lib/visibility";
import { Hint } from "@/shared/ui/primitives/hint";
import { Thumb, THUMB_ICON_SIZE } from "@/shared/ui/primitives/thumb";
import type { MenuOrder } from "../model/use-menu-order";
import { useActiveScroll } from "../model/use-active-scroll";
import { OrderButtons } from "./order-buttons";
import "./categories.css";

type CategoriesProps = {
  categories: CategoryListItem[];
  order: MenuOrder;
  activeId?: string;
  onSelect: (id: string) => void;
};

// Корневые категории квадратами, первой — «создать»
export const Categories = ({ categories, order, activeId, onSelect }: CategoriesProps) => {
  const locale = useLocale();
  const common = useDictionary(commonDictionary);
  const stripRef = useActiveScroll(activeId);

  useDragSort(stripRef, {
    ids: categories.map(({ id }) => id),
    onChange: order.moveCategories,
    enabled: order.canMove,
  });

  // Пока категорию не выбирали, открыта первая. Запоминаем её: первой может стать другая
  const startSorting = (openedId: string) => {
    onSelect(openedId);
    order.start();
  };

  return (
    <div className="board-part">
      <div className="board-part-head">
        <div className="board-part-title">{formatText(common.pages.categories, TEXT_CASE.title)}</div>
        {activeId && <OrderButtons order={order} onStart={() => startSorting(activeId)} />}
      </div>
      <div ref={stripRef} className="board-strip board-tiles">
        <Link href={ROUTES.categoryNew(null, "menu")} className={clsx("board-tile", order.isSorting && "is-locked")}>
          <Thumb size="lg">
            <Plus size={THUMB_ICON_SIZE.lg} />
          </Thumb>
          {formatText(common.create, TEXT_CASE.button)}
        </Link>
        {categories.map((category) => {
          const status = getVisibility(category);

          return (
            <button
              key={category.id}
              type="button"
              data-sort-id={category.id}
              className={clsx(
                "board-tile",
                category.id === activeId && "is-active",
                status !== "available" && "is-pale",
              )}
              onClick={() => onSelect(category.id)}
            >
              <CategoryMedia
                mediaType={category.mediaType}
                emoji={category.emoji}
                picture={category.picture}
                size="lg"
              />
              {displayName(category, locale)}
              {status !== "available" && <Hint>{common.visibility[status]}</Hint>}
            </button>
          );
        })}
      </div>
    </div>
  );
};
