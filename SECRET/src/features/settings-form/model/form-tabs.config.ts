import { settingsDictionary } from "@/entities/settings";
import type { Locale } from "@/shared/config/locale";
import type { SettingsFormValues } from "./settings-form.schema";

// Вкладки настроек: новый раздел — новая строка здесь и своя вкладка в ui/tabs
export type SettingsTab = "locales" | "orders" | "reviews" | "sections" | "animation" | "time" | "panel" | OwnTab;

// Не настройки сайта: их содержимое даёт страница, сохранять там нечего
export type OwnTab = "qr" | "account";

export const SETTINGS_TABS: readonly SettingsTab[] = [
  "locales",
  "orders",
  "reviews",
  "sections",
  "animation",
  "time",
  "panel",
  "qr",
  "account",
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Record<keyof SettingsFormValues, SettingsTab> = {
  enabledLocales: "locales",
  defaultLocale: "locales",
  timeZone: "time",
  currency: "orders",
  orderPhone: "orders",
  acceptsOrders: "orders",
  showReviews: "reviews",
  showPromotions: "sections",
  showPosts: "sections",
  showVacancies: "sections",
  nameAnimation: "animation",
};

// Подписи полей на языке панели для уведомления об ошибках
export const getFieldLabels = (locale: Locale): Record<keyof SettingsFormValues, string> => {
  const dictionary = settingsDictionary[locale];

  return {
    enabledLocales: dictionary.enabledLocales,
    defaultLocale: dictionary.defaultLocale,
    timeZone: dictionary.timeZone,
    currency: dictionary.currency,
    orderPhone: dictionary.orderPhone,
    acceptsOrders: dictionary.acceptsOrders,
    showReviews: dictionary.showReviews,
    showPromotions: dictionary.showPromotions,
    showPosts: dictionary.showPosts,
    showVacancies: dictionary.showVacancies,
    nameAnimation: dictionary.nameAnimation,
  };
};
