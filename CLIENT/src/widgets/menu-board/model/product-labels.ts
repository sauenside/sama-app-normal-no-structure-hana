import type { ProductListItem } from "@/entities/product";

// Метки, которые есть хотя бы у одного продукта, каждая один раз
export const toLabels = (products: ProductListItem[]) => [
  ...new Map(products.flatMap(({ labels }) => labels).map((label) => [label.id, label])).values(),
];

export const filterByLabel = (products: ProductListItem[], labelId: string) =>
  products.filter(({ labels }) => labels.some(({ id }) => id === labelId));
