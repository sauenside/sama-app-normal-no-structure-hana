import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Plus } from "lucide-react";
import clsx from "clsx";
import { categoryDictionary, type CategoryListItem } from "@/entities/category";
import type { ProductListItem } from "@/entities/product";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { useDragSort } from "@/shared/lib/hooks";
import { displayName } from "@/shared/lib/localized";
import { getVisibility } from "@/shared/lib/visibility";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { Hint } from "@/shared/ui/primitives/hint";
import { Thumb, THUMB_ICON_SIZE } from "@/shared/ui/primitives/thumb";
import type { MenuOrder } from "../model/use-menu-order";
import { useMenuViewStore } from "../model/menu-view.store";
import { toSectionId } from "../model/use-section-scroll";
import { ProductCard } from "./product-card";
import "./product-section.css";

type ProductSectionProps = {
  category: CategoryListItem;
  products: ProductListItem[];
  order: MenuOrder;
};

// Продукты одной категории карточками, первой — «продукт» с плюсом
export const ProductSection = ({ category, products, order }: ProductSectionProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(categoryDictionary);
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  const cardsRef = useRef<HTMLDivElement>(null);
  const isVertical = useMenuViewStore(({ view }) => view === "vertical");
  const thumbSize = isVertical ? "fill" : "md";
  const status = getVisibility(category);

  useDragSort(cardsRef, {
    ids: products.map(({ id }) => id),
    onChange: (ids) => order.moveProducts(ids, category.id),
    enabled: order.canMove,
  });

  return (
    <div id={toSectionId(category.id)} className="board-section">
      <div className="board-section-head">
        <div className="board-section-title">{displayName(category, locale)}</div>
        <IconButton
          className={clsx(order.isSorting && "is-locked")}
          onClick={() => router.push(ROUTES.category(category.id, "menu"))}
        >
          <Pencil size={ICON_SIZE.small} />
        </IconButton>
        {status !== "available" && <Hint>{common.visibility[status]}</Hint>}
      </div>
      <div ref={cardsRef} className={clsx("board-cards", isVertical && "is-vertical")}>
        <Link
          href={ROUTES.productNew(category.id, "menu")}
          className={clsx("board-card", order.isSorting && "is-locked")}
        >
          <Thumb size={thumbSize}>
            <Plus size={THUMB_ICON_SIZE[thumbSize]} />
          </Thumb>
          <div className="board-card-name">{formatText(dictionary.board.product, TEXT_CASE.button)}</div>
        </Link>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} thumbSize={thumbSize} isSorting={order.isSorting} />
        ))}
      </div>
    </div>
  );
};
