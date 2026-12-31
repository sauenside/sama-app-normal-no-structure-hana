import type { Dictionary } from "@/shared/config/dictionary";
import { fillText } from "@/shared/lib/formatters";
import { findVariant, toBundled, type CompositionChoice, type ProductChoice } from "./product-choice";
import type { Composition, Product } from "./product.schema";

const compositionLabels = (
  { modifiers, components }: Composition,
  { optionIds, removedIds }: CompositionChoice,
  dictionary: Dictionary,
) => [
  ...modifiers.flatMap(({ options }) => options.filter(({ id }) => optionIds.includes(id)).map(({ name }) => name)),
  ...components
    .filter(({ id }) => removedIds.includes(id))
    .map(({ name }) => fillText(dictionary.without, { name })),
];

const variantLabels = (product: Product, choice: ProductChoice) => {
  const valueIds = findVariant(product, choice)?.valueIds ?? [];
  return product.variantAttributes.flatMap(({ values }) =>
    values.filter(({ id }) => valueIds.includes(id)).map(({ name }) => name),
  );
};

// Места набора, где было что выбирать: «клубничный пончик», «флэт уайт: овсяное молоко».
// Одинаковый выбор на разных местах складывается: «клюквенный морс, 2 шт»
const bundleLabels = (product: Product, choice: ProductChoice, dictionary: Dictionary) => {
  const quantities = new Map<string, number>();

  for (const { group, option, choice: selected } of toBundled(product, choice)) {
    const details = compositionLabels(option.product, selected, dictionary).join(", ");
    if (details || group.options.length > 1) {
      const label = [option.product.name, details].filter(Boolean).join(": ");
      quantities.set(label, (quantities.get(label) ?? 0) + group.quantity);
    }
  }

  return [...quantities].map(([label, quantity]) =>
    quantity > 1 ? `${label}, ${quantity} ${dictionary.units.PIECE}` : label,
  );
};

// Что выбрал покупатель, каждая строка отдельно
export const choiceLabels = (product: Product, choice: ProductChoice, dictionary: Dictionary) =>
  [
    [...variantLabels(product, choice), ...compositionLabels(product, choice, dictionary)].join(", "),
    ...bundleLabels(product, choice, dictionary),
  ].filter(Boolean);
