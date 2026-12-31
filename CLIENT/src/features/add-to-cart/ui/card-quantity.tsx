import { Minus, Plus } from "lucide-react";
import clsx from "clsx";
import { MAX_QUANTITY } from "@/entities/cart";
import type { ProductListItem } from "@/entities/product";
import { ICON_SIZE } from "@/shared/config/icon";
import { useCardQuantity, type DefaultChoice } from "../model/use-card-quantity";

type CardQuantityProps = {
  product: ProductListItem;
  choice: DefaultChoice;
};

// Плюс, а когда продукт уже в корзине, количество. Плюс остаётся на месте, его можно нажимать подряд
export const CardQuantity = ({ product, choice }: CardQuantityProps) => {
  const { quantity, increase, decrease } = useCardQuantity(product, choice);

  return (
    <div className={clsx("product-action", quantity > 0 && "is-open")}>
      {quantity > 0 && (
        <button type="button" onClick={decrease}>
          <Minus size={ICON_SIZE.small} />
        </button>
      )}
      {quantity > 0 && <div className="product-action-count">{quantity}</div>}
      <button type="button" disabled={quantity >= MAX_QUANTITY} onClick={increase}>
        <Plus size={ICON_SIZE.medium} />
      </button>
    </div>
  );
};
