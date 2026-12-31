import type { Currency } from "@/shared/config/currency";
import type { Dictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { fillText, formatMoney } from "@/shared/lib/formatters";
import type { ProductListItem } from "./product.schema";
import { waitLabel } from "./wait-label";

type Details = Pick<ProductListItem, "type" | "isActive" | "availability" | "savings" | "wait">;

const savingsLabel = (
  { amount, isFrom }: NonNullable<Details["savings"]>,
  dictionary: Dictionary,
  currency: Currency,
) => {
  const money = formatMoney(amount, currency);
  return fillText(dictionary.savings, { price: isFrom ? fillText(dictionary.priceFrom, { price: money }) : money });
};

const hoursLabel = ({ from, until }: NonNullable<Details["availability"]>, dictionary: Dictionary) =>
  fillText(dictionary.hours, { from, until });

// Почему сейчас не заказать: «можно заказать с 08:00 до 11:00», «нет в наличии»
export const unavailableLabel = ({ availability }: Pick<Details, "availability">, dictionary: Dictionary) =>
  availability && !availability.isOpen
    ? fillText(dictionary.hoursOnly, { hours: hoursLabel(availability, dictionary) })
    : dictionary.unavailable;

// Не его часы — это не «нет в наличии»: часы написаны рядом
export const isSoldOut = ({ isActive, availability }: Pick<Details, "isActive" | "availability">) =>
  !isActive && (availability?.isOpen ?? true);

// Чем продукт отличается от обычного: «набор, выгода 300 ₸, с 08:00 до 11:00, ожидание 15 мин»
export const detailsLabel = (details: Details, dictionary: Dictionary, locale: Locale, currency: Currency) => {
  const { type, availability, savings, wait } = details;
  const isGone = isSoldOut(details);

  return [
    isGone && dictionary.unavailable,
    type === "BUNDLE" && dictionary.bundle,
    savings && savingsLabel(savings, dictionary, currency),
    availability && hoursLabel(availability, dictionary),
    // Ждать нечего, если не заказать
    wait !== null && !isGone && waitLabel(wait, dictionary, locale),
  ]
    .filter(Boolean)
    .join(", ");
};
