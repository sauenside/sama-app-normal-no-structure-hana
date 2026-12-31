import type { Currency } from "@/shared/config/currency";
import { formatText } from "@/shared/lib/formatters";
import { isSoldOut } from "./details-label";
import type { Product } from "./product.schema";

// Цена и наличие для Google. У разновидностей цены разные, показываем самую низкую
const toOffer = (product: Product, price: number, currency: Currency) => ({
  ...(product.isPriceFrom ? { "@type": "AggregateOffer", lowPrice: price } : { "@type": "Offer", price }),
  priceCurrency: currency,
  availability: `https://schema.org/${isSoldOut(product) ? "OutOfStock" : "InStock"}`,
});

// Продукт для поисковиков. Без цены Google карточку продукта не принимает, тогда её нет совсем
export const toProductData = (product: Product, currency: Currency) => {
  const price = product.sale?.price ?? product.price;
  if (price === null) return null;

  return {
    "@type": "Product",
    name: formatText(product.name),
    description: product.description ?? undefined,
    image: product.pictures.map(({ urls }) => urls.full),
    offers: toOffer(product, price, currency),
  };
};
