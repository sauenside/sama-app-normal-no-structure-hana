import type { Currency } from "@/shared/config/currency";
import type { Dictionary } from "@/shared/config/dictionary";
import { fillText, formatMoney } from "@/shared/lib/formatters";
import type { ProductListItem } from "./product.schema";

// Цена одной строкой: «1 200 ₸», «900 ₸ за кг», «от 9 000 ₸», «цена по запросу»
export const priceLabel = (
  { price, sale, unit, isPriceFrom }: Pick<ProductListItem, "price" | "sale" | "unit" | "isPriceFrom">,
  dictionary: Dictionary,
  currency: Currency,
) => {
  if (price === null) return dictionary.priceOnRequest;

  const money = formatMoney(sale?.price ?? price, currency);
  // За штуку не пишем, это понятно и так
  const label =
    unit === "PIECE" ? money : fillText(dictionary.pricePerUnit, { price: money, unit: dictionary.units[unit] });
  return isPriceFrom ? fillText(dictionary.priceFrom, { price: label }) : label;
};
