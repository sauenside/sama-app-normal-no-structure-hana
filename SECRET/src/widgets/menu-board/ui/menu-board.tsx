"use client";

import { useState } from "react";
import clsx from "clsx";
import { categoryDictionary, useCategoryTree } from "@/entities/category";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { useMenuOrder } from "../model/use-menu-order";
import { Categories } from "./categories";
import { Products } from "./products";
import { SubCategories } from "./sub-categories";
import { ViewSwitch } from "./view-switch";
import "./menu-board.css";

export const MenuBoard = () => {
  const dictionary = useDictionary(categoryDictionary);
  const { data, isError } = useCategoryTree();
  const order = useMenuOrder(data);
  const { categories, isSorting } = order;
  // Нигде не запоминается: меню всегда открывается с первой категории
  const [categoryId, setCategoryId] = useState<string | null>(null);

  if (isError) {
    return (
      <FormPageState>
        {formatText(dictionary.board.notLoaded, TEXT_CASE.hint)}
      </FormPageState>
    );
  }

  if (!data) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  const category = categories.find(({ id }) => id === categoryId) ?? categories.at(0);

  if (!category) {
    return (
      <div className="board">
        <Categories categories={categories} order={order} onSelect={setCategoryId} />
        <FormPageState>{formatText(dictionary.board.empty, TEXT_CASE.hint)}</FormPageState>
      </div>
    );
  }

  return (
    <div className={clsx("board", isSorting && "is-sorting")}>
      <Categories categories={categories} order={order} activeId={category.id} onSelect={setCategoryId} />
      <SubCategories key={category.id} category={category} order={order} />
      <ViewSwitch />
      <Products category={category} order={order} />
    </div>
  );
};
