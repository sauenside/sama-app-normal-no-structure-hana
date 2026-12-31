import type { ComponentType } from "react";
import clsx from "clsx";
import type { ProductListItem } from "../model/product.schema";
import { ProductCard } from "./product-card";
import "./product-cards.css";

type ProductCardsProps = {
  products: ProductListItem[];
  isVertical: boolean;
  // Значок у цены
  Action: ComponentType<{ product: ProductListItem }>;
};

export const ProductCards = ({ products, isVertical, Action }: ProductCardsProps) => (
  <div className={clsx("product-cards", isVertical && "is-vertical")}>
    {products.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        isVertical={isVertical}
        action={<Action product={product} />}
      />
    ))}
  </div>
);
