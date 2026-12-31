// Валюты, которые знает сайт. Какая действует, решает админ в настройках
export const CURRENCIES = ["KZT", "USD", "EUR", "RUB", "GBP", "CNY", "TRY", "AED", "KGS", "UZS"] as const;

export type Currency = (typeof CURRENCIES)[number];

// Как её пишут после цены. У дирхама, сома и сума знака, который есть во всех шрифтах, нет
export const CURRENCY_SIGN: Record<Currency, string> = {
  KZT: "₸",
  USD: "$",
  EUR: "€",
  RUB: "₽",
  GBP: "£",
  CNY: "¥",
  TRY: "₺",
  AED: "Dh",
  KGS: "сом",
  UZS: "сум",
};
