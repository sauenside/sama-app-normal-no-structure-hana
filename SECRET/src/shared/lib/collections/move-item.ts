// Копия списка, где один элемент переставлен на другое место: moveItem([a, b, c], 2, 0) → [c, a, b]
export const moveItem = <T>(items: readonly T[], from: number, to: number) => {
  const rest = items.filter((_, index) => index !== from);
  return [...rest.slice(0, to), items[from], ...rest.slice(to)];
};
