import { findBestSale } from "@/modules/promotion";
import type { VisibleProductRow } from "./product.repository";

type Priced = Pick<VisibleProductRow, "price" | "isActive">;

export type Offerable = Pick<VisibleProductRow, "price" | "promotions"> & { variants: Priced[] };

export const toPromotions = ({ promotions }: Pick<Offerable, "promotions">) =>
  promotions.map(({ promotion }) => promotion);

// Цена на карточке: самая низкая из доступных, isPriceFrom значит «от»: у разновидностей цены разные
export const toOffer = (product: Offerable) => {
  const available = product.variants.filter((variant) => variant.isActive);
  const variants = available.length > 0 ? available : product.variants;
  const prices = new Set(variants.length > 0 ? variants.map(({ price }) => price ?? product.price) : [product.price]);

  const [cheapest] = [...prices]
    .flatMap((price) => (price === null ? [] : { price, sale: findBestSale(price, toPromotions(product)) }))
    .toSorted((first, second) => (first.sale?.price ?? first.price) - (second.sale?.price ?? second.price));

  return { price: cheapest?.price ?? null, sale: cheapest?.sale ?? null, isPriceFrom: prices.size > 1 };
};
