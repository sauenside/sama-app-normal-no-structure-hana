import { z } from "zod";
import { CURRENCIES } from "@/shared/config/currency";
import { LOCALES } from "@/shared/config/locale";
import { NAME_ANIMATIONS } from "@/shared/config/name-animation";

const localeSchema = z.enum(LOCALES);

// Настройки сайта магазина
export const settingsSchema = z.object({
  // Какие языки показывает сайт и на каком открывается
  enabledLocales: z.array(localeSchema).min(1),
  defaultLocale: localeSchema,
  // Например, Asia/Almaty: по этому времени продукты доступны «с 08:00 до 11:00»
  timeZone: z.string(),
  // Знак у всех цен, сами цены при смене не пересчитываются
  currency: z.enum(CURRENCIES),
  // Номер WhatsApp для заказов из корзины; null — заказать на сайте нельзя
  orderPhone: z.string().nullable(),
  // На паузе меню и корзина работают, а отправить заказ нельзя
  acceptsOrders: z.boolean(),
  // Видят ли покупатели одобренные отзывы
  showReviews: z.boolean(),
  // Разделы в меню сайта, скрытый открывается только по прямой ссылке
  showPromotions: z.boolean(),
  showPosts: z.boolean(),
  showVacancies: z.boolean(),
  // Анимация названия в шапке сайта
  nameAnimation: z.enum(NAME_ANIMATIONS),
  updatedAt: z.string(),
});

export type Settings = z.infer<typeof settingsSchema>;
export type SettingsInput = Partial<Omit<Settings, "updatedAt">>;
