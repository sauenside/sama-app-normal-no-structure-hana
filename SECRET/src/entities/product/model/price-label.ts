import type { Currency } from "@/shared/config/currency";
import type { Locale } from "@/shared/config/locale";
import { fillText, formatMoney } from "@/shared/lib/formatters";
import { productDictionary } from "../dictionary/product.dictionary";
import type { Product } from "./schemas";

// Цена одной строкой: «1 200 ₸», «900 ₸ за кг», «цена по запросу»
export const priceLabel = (
  { price, unit }: Pick<Product, "price" | "unit">,
  locale: Locale,
  currency: Currency,
) => {
  const { priceOnRequest, pricePerUnit, shortUnits } = productDictionary[locale];
  if (price === null) return priceOnRequest;

  const money = formatMoney(price, currency);
  // За штуку не пишем, это понятно и так
  return unit === "PIECE" ? money : fillText(pricePerUnit, { price: money, unit: shortUnits[unit] });
};
