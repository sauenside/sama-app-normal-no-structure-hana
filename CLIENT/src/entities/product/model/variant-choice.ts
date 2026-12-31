import type { Product, Variant } from "./product.schema";

const countCommon = (first: Variant, second: Variant) =>
  first.valueIds.filter((valueId) => second.valueIds.includes(valueId)).length;

// Отличаются одним значением: «25 см, традиционное» и «30 см, традиционное»
const isNeighbour = (first: Variant, second: Variant) => countCommon(first, second) === first.valueIds.length - 1;

// Всё, к чему можно прийти, меняя по одному значению за раз. Список растёт, пока его обходим
const findReachable = (variants: Variant[], current: Variant) => {
  const reached = [current];
  for (const variant of reached) {
    reached.push(...variants.filter((other) => !reached.includes(other) && isNeighbour(variant, other)));
  }
  return reached;
};

export const isValueInStock = ({ variants }: Product, valueId: string) =>
  variants.some((variant) => variant.isActive && variant.valueIds.includes(valueId));

// Что будет, если нажать на значение. Остальной выбор не меняется, а если так не бывает, нажать нельзя: undefined.
// Исключение — тупик: белая футболка только M, чёрная только L, по одному не поменять. Тогда берём самую похожую
export const pickVariant = ({ variants }: Product, current: Variant | undefined, valueId: string) => {
  if (!current || current.valueIds.includes(valueId)) return current;

  const inStock = variants.filter(({ isActive }) => isActive);
  const matches = inStock.filter(({ valueIds }) => valueIds.includes(valueId));
  const reachable = findReachable(inStock, current);

  return matches.some((variant) => reachable.includes(variant))
    ? matches.find((variant) => isNeighbour(variant, current))
    : matches.toSorted((first, second) => countCommon(second, current) - countCommon(first, current)).at(0);
};
