"use client";

import { formatMoney, formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { priceLabel } from "../model/price-label";
import type { ProductListItem } from "../model/product.schema";
import "./product-price.css";

type ProductPriceProps = {
  product: Pick<ProductListItem, "price" | "sale" | "unit" | "isPriceFrom">;
};

// Цена и зачёркнутая прежняя, если идёт акция
export const ProductPrice = ({ product }: ProductPriceProps) => {
  const { dictionary, currency } = useLocale();

  return (
    <div className="price">
      <div>{formatText(priceLabel(product, dictionary, currency))}</div>
      {product.sale && product.price !== null && <div className="old-price">{formatMoney(product.price, currency)}</div>}
    </div>
  );
};
