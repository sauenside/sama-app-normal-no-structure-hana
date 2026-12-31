export type PositionRow = { id: string; position: number };

// Группа делит между собой те же номера, что и раньше, поэтому соседей из других групп это не сдвигает.
// Одинаковые номера расходятся: иначе порядок остался бы случайным
const reorderGroup = (ids: string[], positionById: Map<string, number>): PositionRow[] => {
  // Запись могли удалить, пока её двигали
  const known = ids.filter((id) => positionById.has(id));
  const positions = known.map((id) => positionById.get(id) ?? 0).sort((first, second) => first - second);

  let previous = 0;
  return known.map((id, index) => {
    previous = Math.max(positions[index], previous + 1);
    return { id, position: previous };
  });
};

// Новые номера для всех групп сразу
export const reorderGroups = (groups: string[][], saved: PositionRow[]) => {
  const positionById = new Map(saved.map(({ id, position }) => [id, position]));
  return groups.flatMap((ids) => reorderGroup(ids, positionById));
};
