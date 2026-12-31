// Для записей без «доступна»: их можно только показать или скрыть, например атрибут и компонент
export const DISPLAY_STATUSES = ["visible", "hidden"] as const;

export type DisplayStatusValue = (typeof DISPLAY_STATUSES)[number];

