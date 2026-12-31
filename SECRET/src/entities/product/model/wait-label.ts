import type { Locale } from "@/shared/config/locale";
import { countLabel, fillText } from "@/shared/lib/formatters";
import { productDictionary } from "../dictionary/product.dictionary";
import type { Product } from "./schemas";
import { WAIT_UNIT_MINUTES } from "./wait.config";

// Как на сайте: «ожидание 1 ч 30 мин», «ожидание 2 дня», null — не указано
export const waitLabel = ({ wait }: Pick<Product, "wait">, locale: Locale) => {
  if (wait === null) return null;
  const { waitFor, dayNouns, hoursShort, minutesShort } = productDictionary[locale];
  const days = Math.floor(wait / WAIT_UNIT_MINUTES.DAY);
  const hours = Math.floor((wait % WAIT_UNIT_MINUTES.DAY) / WAIT_UNIT_MINUTES.HOUR);
  const minutes = wait % WAIT_UNIT_MINUTES.HOUR;
  const time = [
    days > 0 && countLabel(days, dayNouns, locale),
    hours > 0 && fillText(hoursShort, { count: hours }),
    minutes > 0 && fillText(minutesShort, { count: minutes }),
  ]
    .filter(Boolean)
    .join(" ");

  return fillText(waitFor, { time });
};
