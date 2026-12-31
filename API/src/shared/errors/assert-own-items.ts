import { AppError } from "./app-error";

// Вложенный список сохраняется целиком: id строки должен принадлежать этой записи и не повторяться
export const assertOwnItems = (items: { id?: string }[], saved: { id: string }[], path: string) => {
  const ownIds = new Set(saved.map((item) => item.id));
  const seenIds = new Set<string>();
  items.forEach(({ id }, index) => {
    if (!id) return;
    if (!ownIds.has(id)) throw AppError.validation({ [`${path}.${index}.id`]: "not found" });
    if (seenIds.has(id)) throw AppError.validation({ [`${path}.${index}.id`]: "repeated" });
    seenIds.add(id);
  });
};
