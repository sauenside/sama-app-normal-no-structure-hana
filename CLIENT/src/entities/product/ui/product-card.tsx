"use client";

import type { ReactNode } from "react";
import clsx from "clsx";
import { ROUTES } from "@/shared/config/routes";
import { formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { HoverLink } from "@/shared/ui/primitives/hover-link";
import { Thumb } from "@/shared/ui/primitives/thumb";
import type { ProductListItem } from "../model/product.schema";
import { ProductLabels } from "./product-labels";
import { ProductPrice } from "./product-price";
import "./product-card.css";

type ProductCardProps = {
  product: ProductListItem;
  isVertical: boolean;
  // Значок у цены: лежит поверх ссылки, а не внутри, кнопке в ссылке не место
  action: ReactNode;
};

export const ProductCard = ({ product, isVertical, action }: ProductCardProps) => {
  const { toPath } = useLocale();

  return (
    <div
      className={clsx(
        "product-card",
        isVertical && "is-vertical",
        !product.isActive && "is-pale",
      )}
    >
      <HoverLink href={toPath(ROUTES.product(product.slug))} className="product-card-link">
        <Thumb
          media={product}
          size={isVertical ? "fill" : "lg"}
          alt={product.name}
        />
        <div className="product-card-content">
          <div className="product-card-name">{formatText(product.name)}</div>
          <ProductPrice product={product} />
        </div>
      </HoverLink>
      {product.cardLabel && <ProductLabels labels={[product.cardLabel]} />}
      {action}
    </div>
  );
};
