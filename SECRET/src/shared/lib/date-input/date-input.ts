const MINUTE = 60_000;

// Дату начали вводить, но не закончили
export const INCOMPLETE_DATE = "incomplete";

// Дата из API → местное время для поля: «2026-12-31T18:59:00.000Z» → «2026-12-31T23:59», null → пусто
export const toDateInput = (iso: string | null) => {
  if (!iso) return "";
  const date = new Date(iso);
  return new Date(date.getTime() - date.getTimezoneOffset() * MINUTE).toISOString().slice(0, 16);
};

// Местное время из поля → дата для API, пусто → null
export const fromDateInput = (value: string) => (value ? new Date(value).toISOString() : null);
