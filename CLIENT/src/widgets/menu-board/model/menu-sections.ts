import type { Category } from "@/entities/category";
import type { ProductListItem } from "@/entities/product";

export type MenuSection = Pick<Category, "id" | "name"> & { products: ProductListItem[] };

// Продукты категории по группам: сначала её собственные, потом каждой подкатегории. Пустые группы не показываем
export const toSections = (category: Category, products: ProductListItem[]): MenuSection[] =>
  [category, ...category.children]
    .map(({ id, name }) => ({ id, name, products: products.filter((product) => product.category.id === id) }))
    .filter((section) => section.products.length > 0);
