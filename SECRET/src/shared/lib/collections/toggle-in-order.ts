// Добавляет id к выбранным или убирает его; выбранные остаются в порядке всего списка, а не нажатий
export const toggleInOrder = (allIds: readonly string[], selectedIds: readonly string[], id: string) =>
  allIds.filter((itemId) => (itemId === id ? !selectedIds.includes(id) : selectedIds.includes(itemId)));
