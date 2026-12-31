import { X } from "lucide-react";
import clsx from "clsx";
import { MAX_QUANTITY, useCartStore } from "@/entities/cart";
import { ProductPrice, unavailableLabel } from "@/entities/product";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { formatMoney, formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { Stepper } from "@/shared/ui/controls/stepper";
import { Hint } from "@/shared/ui/primitives/hint";
import { HoverLink } from "@/shared/ui/primitives/hover-link";
import { Thumb } from "@/shared/ui/primitives/thumb";
import type { CartRow } from "../model/cart-rows";
import "./cart-item.css";

const NO_MEDIA = { mediaType: "NONE", emoji: null, picture: null } as const;

export const CartItem = ({ row: { line, product, isFit, labels, unitPrice, price } }: { row: CartRow }) => {
  const { dictionary, currency, toPath } = useLocale();
  const setQuantity = useCartStore((state) => state.setQuantity);
  const remove = useCartStore((state) => state.remove);

  const picture = product?.pictures.at(0) ?? null;
  const name = product?.name ?? dictionary.unavailable;

  return (
    <div className={clsx("cart-item", !isFit && "is-pale")}>
      <Thumb media={product ? { ...product, picture } : NO_MEDIA} size="md" alt={name} />
      <div className="cart-item-content">
        <div className="cart-item-line">
          {product ? (
            <HoverLink href={toPath(ROUTES.product(product.slug))} className="cart-item-name">
              {formatText(name)}
            </HoverLink>
          ) : (
            <div className="cart-item-name">{formatText(name)}</div>
          )}
          <button type="button" className="cart-item-remove" onClick={() => remove(line.id)}>
            <X size={ICON_SIZE.medium} />
          </button>
        </div>
        {product && isFit && price !== null && (
          <ProductPrice product={{ ...unitPrice, unit: product.unit, isPriceFrom: false }} />
        )}
        {labels.map((label) => (
          <Hint key={label}>{label}</Hint>
        ))}
        {product && !isFit && <Hint>{unavailableLabel(product, dictionary)}</Hint>}
      </div>
      {isFit && (
        <div className="cart-item-line">
          <Stepper value={line.quantity} max={MAX_QUANTITY} onChange={(quantity) => setQuantity(line.id, quantity)} />
          <div className="cart-item-price">
            {price === null ? formatText(dictionary.priceOnRequest) : formatMoney(price, currency)}
          </div>
        </div>
      )}
    </div>
  );
};
