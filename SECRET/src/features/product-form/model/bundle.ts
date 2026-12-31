import { productDictionary, type ProductListItem, type ProductRef } from "@/entities/product";
import type { Currency } from "@/shared/config/currency";
import type { Locale } from "@/shared/config/locale";
import { fillText, formatMoney } from "@/shared/lib/formatters";
import { localizedFields } from "@/shared/lib/localized";
import { toPrice, type BundleGroupFormValues, type ProductFormValues } from "./product-form.schema";

let createdGroups = 0;

export const createBundleGroup = (product: ProductRef): BundleGroupFormValues => {
  createdGroups += 1;
  return {
    id: null,
    key: `new-${createdGroups}`,
    ...localizedFields("name", () => ""),
    quantity: "1",
    options: [{ product, price: "" }],
  };
};

// Почему продукт нельзя положить в набор
export const getBundleRefusal = ({ type, variantsCount }: ProductListItem, locale: Locale) => {
  const { bundle } = productDictionary[locale];
  if (type === "BUNDLE") return bundle.isBundle;
  return variantsCount > 0 ? bundle.hasVariants : undefined;
};

// Из нескольких продуктов покупатель выбирает один
export const hasChoice = ({ options }: Pick<BundleGroupFormValues, "options">) => options.length > 1;

type Range = { min: number; max: number };

const toRange = (numbers: number[]): Range => ({ min: Math.min(...numbers), max: Math.max(...numbers) });

const addRanges = (ranges: Range[]) =>
  ranges.reduce((total, { min, max }) => ({ min: total.min + min, max: total.max + max }), { min: 0, max: 0 });

const rangeLabel = ({ min, max }: Range, locale: Locale, currency: Currency) => {
  const money = formatMoney(min, currency);
  return min === max ? money : fillText(productDictionary[locale].priceFrom, { price: money });
};

// Что покупатель сэкономит: «по отдельности от 3 000 ₸, выгода от 300 ₸»
export const bundleSavingsLabel = (
  { price, bundleGroups }: Pick<ProductFormValues, "price" | "bundleGroups">,
  locale: Locale,
  currency: Currency,
) => {
  if (bundleGroups.length === 0) return undefined;

  const { bundle } = productDictionary[locale];
  if (bundleGroups.some(({ options }) => options.some(({ product }) => product.price === null))) {
    return bundle.unknownSavings;
  }

  const rows = bundleGroups.map((group) =>
    group.options.map(({ product, price: surcharge }) => ({
      separate: (product.price ?? 0) * Number(group.quantity),
      surcharge: hasChoice(group) ? Number(surcharge) : 0,
    })),
  );
  const separately = fillText(bundle.separately, {
    price: rangeLabel(addRanges(rows.map((row) => toRange(row.map((item) => item.separate)))), locale, currency),
  });

  const bundlePrice = toPrice(price);
  if (bundlePrice === null) return separately;

  const total = addRanges(rows.map((row) => toRange(row.map((item) => item.separate - item.surcharge))));
  const savings = { min: total.min - bundlePrice, max: total.max - bundlePrice };
  return savings.min > 0
    ? fillText(bundle.savings, { separately, price: rangeLabel(savings, locale, currency) })
    : fillText(bundle.noSavings, { separately });
};
