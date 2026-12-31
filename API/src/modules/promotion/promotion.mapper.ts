import type { PictureRef, ToPictureView } from "@/modules/picture";
import { toProductRef, type ProductRef } from "@/modules/product";
import type { Promotion } from "@/shared/database";
import { pickLocalized, pickLocalizedOrAny, type Locale } from "@/shared/i18n";
import { getPhase } from "./promotion.phase";

type PromotionRow = Promotion & { picture: PictureRef | null };

export type PromotionDetail = PromotionRow & { products: { product: ProductRef }[] };

export const toSecretPromotion = ({ picture, ...promotion }: PromotionRow, toPicture: ToPictureView, now: Date) => ({
  ...promotion,
  picture: toPicture(picture),
  phase: getPhase(promotion, now),
});

// Одна акция для формы: ещё и её продукты
export const toSecretPromotionDetail = (
  { products, ...promotion }: PromotionDetail,
  toPicture: ToPictureView,
  now: Date,
) => ({
  ...toSecretPromotion(promotion, toPicture, now),
  products: products.map(({ product }) => toProductRef(product, toPicture)),
});

export const toClientPromotion = (promotion: PromotionRow, locale: Locale, toPicture: ToPictureView) => ({
  id: promotion.id,
  slug: promotion.slug,
  // Название на выключенном раньше языке могло остаться пустым
  name: pickLocalizedOrAny(promotion, "name", locale),
  description: pickLocalized(promotion, "description", locale),
  isActive: promotion.isActive,
  picture: toPicture(promotion.picture),
  color: promotion.color,
  discountType: promotion.discountType,
  discountValue: promotion.discountValue,
  startsAt: promotion.startsAt,
  endsAt: promotion.endsAt,
});
