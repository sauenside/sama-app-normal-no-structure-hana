import { CURRENCY_SIGN, type Currency } from "@/shared/config/currency";
import { groupDigits } from "./number.format";

// 1200 → «1 200 ₸»
export const formatMoney = (value: number, currency: Currency) =>
  `${groupDigits(value)}\u00a0${CURRENCY_SIGN[currency]}`;
