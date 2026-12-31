import { z } from "zod";
import { MINUTES_IN_DAY } from "../time";

// Деньги целым числом; потолок с запасом укладывается в Int базы
export const MONEY_MAX = 999_999_999;

export const priceSchema = z.number().int().min(0).max(MONEY_MAX);

// Минуты от начала дня: 480 — это 08:00
export const minuteSchema = z
  .number()
  .int()
  .min(0)
  .max(MINUTES_IN_DAY - 1);

export const positionSchema = z.number().int().min(1).max(1_000_000);
