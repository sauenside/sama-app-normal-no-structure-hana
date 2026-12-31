import { DiscountType, type Promotion } from "@/shared/database";

type Discount = Pick<Promotion, "id" | "discountType" | "discountValue">;

export type Sale = {
  // Цена со скидкой, целым числом
  price: number;
  promotionId: string;
};

const applyDiscount = (price: number, { discountType, discountValue }: Discount) => {
  if (discountType === DiscountType.NONE || discountValue === null) return price;
  if (discountType === DiscountType.PERCENT) return Math.round((price * (100 - discountValue)) / 100);
  return Math.max(price - discountValue, 0);
};

// Самая выгодная скидка для этой цены: скидки не складываются, при равных берётся акция выше по списку.
// Для каждой цены отдельно: 10% выгоднее для дорогого продукта, а 500 ₸ для дешёвого
export const findBestSale = (price: number | null, promotions: Discount[]): Sale | null => {
  if (price === null) return null;
  return promotions
    .map((promotion) => ({ price: applyDiscount(price, promotion), promotionId: promotion.id }))
    .reduce<Sale | null>((best, sale) => (sale.price < (best?.price ?? price) ? sale : best), null);
};
