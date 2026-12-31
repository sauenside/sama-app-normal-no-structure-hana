import type { Locale } from "@/shared/config/locale";
import { fillText } from "@/shared/lib/formatters";
import { toTimeInput } from "@/shared/lib/time-input";
import { productDictionary } from "../dictionary/product.dictionary";
import type { Product } from "./schemas";

// Часы продукта: «с 08:00 до 12:00», null — доступен весь день
export const hoursLabel = (
  { availableFrom, availableUntil }: Pick<Product, "availableFrom" | "availableUntil">,
  locale: Locale,
) =>
  availableFrom === null || availableUntil === null
    ? null
    : fillText(productDictionary[locale].hours, { from: toTimeInput(availableFrom), until: toTimeInput(availableUntil) });
