"use client";

import clsx from "clsx";
import type { Category } from "@/entities/category";
import type { ProductListItem } from "@/entities/product";
import { CartBar } from "@/features/cart-bar";
import { ROUTES } from "@/shared/config/routes";
import { useLocale } from "@/shared/providers";
import { SearchLink } from "@/shared/ui/controls/search-field";
import { MessagePage } from "@/shared/ui/templates/message-page";
import { toSections } from "../model/menu-sections";
import { useMenuStore } from "../model/menu.store";
import { Categories } from "./categories";
import { Products } from "./products";
import { SubCategories } from "./sub-categories";
import { ViewSwitch } from "./view-switch";
import "./menu-board.css";

type MenuBoardProps = {
  categories: Category[];
  products: ProductListItem[];
};

export const MenuBoard = ({ categories, products }: MenuBoardProps) => {
  const { dictionary, toPath } = useLocale();
  const { categoryId, setCategoryId } = useMenuStore();

  // Категория без продуктов покупателю не нужна
  const filled = categories.filter((category) => toSections(category, products).length > 0);
  const category = filled.find(({ id }) => id === categoryId) ?? filled.at(0);

  if (!category) return <MessagePage title={dictionary.menuEmpty} />;

  const sections = toSections(category, products);
  const subSections = sections.filter(({ id }) => id !== category.id);

  return (
    <div className="menu-board">
      <SearchLink href={toPath(ROUTES.search)}>{dictionary.searchPlaceholder}</SearchLink>
      <Categories categories={filled} activeId={category.id} onSelect={setCategoryId} />
      <div className={clsx("menu-board-body", subSections.length > 0 && "has-bar", categoryId && "is-chosen")}>
        <div className="sub-categories">
          {subSections.length > 0 && <SubCategories key={category.id} sections={subSections} />}
        </div>
        <div className="menu-board-content">
          <ViewSwitch />
          <Products key={category.id} sections={sections} />
        </div>
      </div>
      <CartBar />
    </div>
  );
};
