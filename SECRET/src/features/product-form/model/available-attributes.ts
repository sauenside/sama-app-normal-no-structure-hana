import type { Product } from "@/entities/product";
import type { FormOptions } from "./use-form-options";

// Атрибуты, которые есть у продукта сейчас: и характеристики, и те, что выбирает покупатель
const savedAttributeIds = ({ attributes, variants }: Product) => [
  ...attributes.map(({ attribute }) => attribute.id),
  ...variants.flatMap(({ values }) => values.map(({ attributeId }) => attributeId)),
];

// Атрибуты, которые заполняют у продукта: из его категории и её родителя.
// Уже сохранённые остаются, даже если их убрали из категории, пока сама категория прежняя
export const getAvailableAttributes = (
  { attributes, categories }: Pick<FormOptions, "attributes" | "categories">,
  categoryId: string,
  product: Product | undefined,
) => {
  const category = categories.find(({ id }) => id === categoryId);
  const availableIds = new Set([
    ...(category?.attributeIds ?? []),
    ...(category?.parent?.attributeIds ?? []),
    ...(product?.categoryId === categoryId ? savedAttributeIds(product) : []),
  ]);
  return attributes.filter(({ id }) => availableIds.has(id));
};
