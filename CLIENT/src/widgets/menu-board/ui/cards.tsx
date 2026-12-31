import { ProductCards, type ProductListItem } from "@/entities/product";
import { ProductAction } from "@/features/add-to-cart";
import { useMenuViewStore } from "../model/menu-view.store";

// Карточки в выбранном виде: вертикальные или горизонтальные
export const Cards = ({ products }: { products: ProductListItem[] }) => {
  const view = useMenuViewStore((state) => state.view);

  return <ProductCards products={products} isVertical={view === "vertical"} Action={ProductAction} />;
};
