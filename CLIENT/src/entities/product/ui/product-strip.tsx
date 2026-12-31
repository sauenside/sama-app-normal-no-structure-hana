import type { ComponentType } from "react";
import type { ProductListItem } from "../model/product.schema";
import { ProductCard } from "./product-card";
import "./product-strip.css";

type ProductStripProps = {
  products: ProductListItem[];
  // Значок у цены
  Action: ComponentType<{ product: ProductListItem }>;
};

// Карточки в один ряд, листаются вбок
export const ProductStrip = ({ products, Action }: ProductStripProps) => (
  <div className="product-strip">
    {products.map((product) => (
      <ProductCard key={product.id} product={product} isVertical action={<Action product={product} />} />
    ))}
  </div>
);
