export type ProductsCount = { _count: { products: number } };

// Вместе с продуктами подкатегорий: у корневой своих может не быть ни одного
export const countProducts = ({ _count, children = [] }: ProductsCount & { children?: ProductsCount[] }) =>
  children.reduce((total, child) => total + child._count.products, _count.products);
