import { requestAll, requestOne } from "@/shared/api/client";
import type { Locale } from "@/shared/config/locale";
import { pickDaily } from "@/shared/lib/pick-daily";
import { remember } from "@/shared/lib/remember";
import { productListItemSchema, productSchema } from "../model/product.schema";

// Весь каталог сразу: категории и поиск в меню переключаются без ожидания
export const getProducts = (locale: Locale) =>
  remember(`products:${locale}`, () => requestAll("/products", productListItemSchema, { locale }));

// Что ещё посмотреть: из тех, что есть в наличии, каждый день другие
export const getSuggestedProducts = async (locale: Locale, count: number) =>
  pickDaily(
    (await getProducts(locale)).filter(({ isActive }) => isActive),
    count,
  );

export const getPromotionProducts = (promotionId: string, locale: Locale) =>
  remember(`promotion-products:${locale}:${promotionId}`, () =>
    requestAll("/products", productListItemSchema, { locale, promotionId }),
  );

// По адресу страницы или id; null — такого продукта нет
export const getProduct = (key: string, locale: Locale) =>
  remember(`product:${locale}:${key}`, () =>
    requestOne(`/products/${encodeURIComponent(key)}`, productSchema, { locale }),
  );
