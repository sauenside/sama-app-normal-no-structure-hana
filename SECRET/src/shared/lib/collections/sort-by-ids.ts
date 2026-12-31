// Копия списка в порядке ids; те, кого в ids нет, остаются в конце: sortByIds([a, b, c], ["c", "a"]) → [c, a, b]
export const sortByIds = <T extends { id: string }>(items: readonly T[], ids: readonly string[]) => {
  const toPlace = ({ id }: T) => (ids.includes(id) ? ids.indexOf(id) : ids.length);
  return [...items].sort((first, second) => toPlace(first) - toPlace(second));
};
