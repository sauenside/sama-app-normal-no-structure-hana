import { z } from "zod";
import { CURRENCIES } from "@/shared/config/currency";
import { LOCALES } from "@/shared/config/locale";
import { NAME_ANIMATIONS } from "@/shared/config/name-animation";

export const settingsSchema = z.object({
  // Языки в переключателе
  enabledLocales: z.array(z.enum(LOCALES)),
  // На нём сайт открывается, всегда среди включённых
  defaultLocale: z.enum(LOCALES),
  // Часы магазина: сроки акций показываем по ним, а не по часам сервера
  timeZone: z.string(),
  // Знак у всех цен
  currency: z.enum(CURRENCIES),
  // Номер WhatsApp, куда уходит заказ; null — заказать на сайте нельзя
  orderPhone: z.string().nullable(),
  // На паузе меню и корзина работают, а отправить заказ нельзя
  acceptsOrders: z.boolean(),
  // Выключено — отзывов не показываем, написать новый всё равно можно
  showReviews: z.boolean(),
  // Разделы в боковой панели, скрытый открывается только по прямой ссылке
  showPromotions: z.boolean(),
  showPosts: z.boolean(),
  showVacancies: z.boolean(),
  // Анимация названия в шапке сайта
  nameAnimation: z.enum(NAME_ANIMATIONS),
});

export type Settings = z.infer<typeof settingsSchema>;
