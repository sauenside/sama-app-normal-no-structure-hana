"use client";

import { categoryDictionary, type CategoryListItem } from "@/entities/category";
import { useCategoryProducts } from "@/entities/product";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { sortByIds } from "@/shared/lib/collections";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import type { MenuOrder } from "../model/use-menu-order";
import { ProductSection } from "./product-section";
import "./products.css";

type ProductsProps = {
  category: CategoryListItem;
  order: MenuOrder;
};

// Продукты: сначала самой категории, потом каждой подкатегории
export const Products = ({ category, order }: ProductsProps) => {
  const dictionary = useDictionary(categoryDictionary);
  const { data: products, isError } = useCategoryProducts(category.id);

  if (isError) {
    return <FormPageState>{formatText(dictionary.board.productsNotLoaded, TEXT_CASE.hint)}</FormPageState>;
  }

  if (!products) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  return (
    <div className="board-sections">
      {[category, ...(category.children ?? [])].map((section) => (
        <ProductSection
          key={section.id}
          category={section}
          products={sortByIds(
            products.filter(({ categoryId }) => categoryId === section.id),
            order.productOrders[section.id] ?? [],
          )}
          order={order}
        />
      ))}
    </div>
  );
};
