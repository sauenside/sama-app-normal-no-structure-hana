import type { Settings } from "@/shared/database";

// Витрине не нужны служебные поля
export const toClientSettings = ({
  enabledLocales,
  defaultLocale,
  timeZone,
  currency,
  orderPhone,
  acceptsOrders,
  showReviews,
  showPromotions,
  showPosts,
  showVacancies,
  nameAnimation,
}: Settings) => ({
  enabledLocales,
  defaultLocale,
  timeZone,
  currency,
  orderPhone,
  acceptsOrders,
  showReviews,
  showPromotions,
  showPosts,
  showVacancies,
  nameAnimation,
});

export const toSecretSettings = ({ id: _id, ...settings }: Settings) => settings;
