import type { CursorPage } from "../schemas";

// Больше сервер за один запрос не отдаёт
const MAX_PAGE_SIZE = 100;

// Все записи списка сразу, порция за порцией: там, где подгрузка по скроллу сбивала бы раскладку
export const loadAllPages = async <T>(
  loadPage: (page: { cursor: string | null; limit: number }) => Promise<CursorPage<T>>,
) => {
  const items: T[] = [];
  let cursor: string | null = null;

  do {
    const page: CursorPage<T> = await loadPage({ cursor, limit: MAX_PAGE_SIZE });
    items.push(...page.items);
    cursor = page.nextCursor;
  } while (cursor);

  return items;
};
