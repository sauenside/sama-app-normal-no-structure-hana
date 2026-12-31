import Link from "next/link";
import clsx from "clsx";
import {
  hoursLabel,
  ProductPrice,
  ProductThumb,
  productDictionary,
  waitLabel,
  type ProductListItem,
} from "@/entities/product";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary, useLocale } from "@/shared/i18n";
import { countLabel } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { getVisibility } from "@/shared/lib/visibility";
import { Hint } from "@/shared/ui/primitives/hint";
import type { ThumbSize } from "@/shared/ui/primitives/thumb";
import "./product-card.css";

type ProductCardProps = {
  product: ProductListItem;
  thumbSize: ThumbSize;
  // Карточку двигают, а не открывают
  isSorting: boolean;
};

export const ProductCard = ({ product, thumbSize, isSorting }: ProductCardProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(productDictionary);
  const status = getVisibility(product);
  // Чем продукт отличается от обычного: «нет в наличии, набор, 3 разновидности, с 08:00 до 12:00, ожидание 15 мин»
  const details = [
    status !== "available" && dictionary.statuses[status],
    product.type === "BUNDLE" && dictionary.types.BUNDLE,
    product.variantsCount > 0 && countLabel(product.variantsCount, dictionary.variantNouns, locale),
    hoursLabel(product, locale),
    waitLabel(product, locale),
  ]
    .filter(Boolean)
    .join(", ");


  // В режиме перестановки это та же ссылка, только без адреса: другой элемент моргнул бы картинкой
  return (
    <Link
      href={isSorting ? "#" : ROUTES.product(product.id, "menu")}
      data-sort-id={product.id}
      className={clsx("board-card", status !== "available" && "is-pale")}
      onClick={(event) => isSorting && event.preventDefault()}
    >
      <ProductThumb product={product} size={thumbSize} />
      <div className="board-card-content">
        <div className="board-card-name">{displayName(product, locale)}</div>
        <ProductPrice product={product} />
        {details && <Hint>{details}</Hint>}
      </div>
    </Link>
  );
};
