"use client";

import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { categoryDictionary, type CategoryListItem } from "@/entities/category";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { useDragSort } from "@/shared/lib/hooks";
import { displayName } from "@/shared/lib/localized";
import { getVisibility } from "@/shared/lib/visibility";
import { Button } from "@/shared/ui/controls/button";
import type { MenuOrder } from "../model/use-menu-order";
import { useActiveScroll } from "../model/use-active-scroll";
import { useSectionScroll } from "../model/use-section-scroll";
import "./sub-categories.css";

type SubCategoriesProps = {
  category: CategoryListItem;
  order: MenuOrder;
};

// Подкатегории кнопками: нажатие прокручивает к их продуктам, первой — «создать»
export const SubCategories = ({ category, order }: SubCategoriesProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(categoryDictionary);
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  const subcategories = category.children ?? [];
  const { activeId, barRef, scrollToSection } = useSectionScroll(subcategories.map(({ id }) => id));
  const stripRef = useActiveScroll(activeId);

  useDragSort(stripRef, {
    ids: subcategories.map(({ id }) => id),
    onChange: (ids) => order.moveCategories(ids, category.id),
    enabled: order.canMove,
  });

  return (
    <div ref={barRef} className="board-part board-bar">
      <div className="board-part-title">{formatText(dictionary.board.subcategories, TEXT_CASE.title)}</div>
      <div ref={stripRef} className="board-strip">
        <Button
          className={clsx(order.isSorting && "is-locked")}
          onClick={() => router.push(ROUTES.categoryNew(category.id, "menu"))}
        >
          <Plus size={ICON_SIZE.medium} strokeWidth={ICON_STROKE.bold} />
          {common.create}
        </Button>
        {subcategories.map((subcategory) => {
          const isActive = subcategory.id === activeId;

          return (
            <Button
              key={subcategory.id}
              data-sort-id={subcategory.id}
              variant={isActive ? "primary" : "default"}
              className={clsx(isActive && "is-active", getVisibility(subcategory) !== "available" && "is-pale")}
              onClick={() => scrollToSection(subcategory.id)}
            >
              {displayName(subcategory, locale)}
            </Button>
          );
        })}
      </div>
    </div>
  );
};
