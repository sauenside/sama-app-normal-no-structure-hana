"use client";

import { ArrowRight } from "lucide-react";
import type { ProductListItem } from "@/entities/product";
import { ICON_SIZE } from "@/shared/config/icon";
import { CardQuantity } from "./card-quantity";
import "./product-action.css";

// Эти единицы по одной не покупают, сколько нужно, пишут на странице продукта
const SMALL_UNITS: ProductListItem["unit"][] = ["GRAM", "MILLILITER"];

// Рядом с ценой на карточке: плюс кладёт в корзину, а где сначала нужно выбрать или узнать цену,
// стрелка ведёт на страницу. Чего нет в наличии, без значка
export const ProductAction = ({ product }: { product: ProductListItem }) => {
  const { isActive, price, unit, defaultChoice } = product;
  if (!isActive) return null;

  return defaultChoice && price !== null && !SMALL_UNITS.includes(unit) ? (
    <CardQuantity product={product} choice={defaultChoice} />
  ) : (
    <div className="product-action is-arrow">
      <ArrowRight size={ICON_SIZE.medium} />
    </div>
  );
};
