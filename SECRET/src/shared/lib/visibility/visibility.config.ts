export const VISIBILITY_STATUSES = ["available", "unavailable", "hidden"] as const;

// available — открывается; unavailable — видна серой «Закрыта»; hidden — покупатели не видят
export type VisibilityStatus = (typeof VISIBILITY_STATUSES)[number];

// Подписи по умолчанию в общем словаре; у сущности могут быть свои, например «в наличии» у продукта
export type VisibilityLabels = Record<VisibilityStatus, string>;
