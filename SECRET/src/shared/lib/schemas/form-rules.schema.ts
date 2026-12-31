import { z } from "zod";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { fillText } from "../formatters";
import { SLUG_MAX_LENGTH, SLUG_PATTERN } from "../slug";

const DESCRIPTION_MAX_LENGTH = 1000;

const NOTE_MAX_LENGTH = 100;

export const NAME_MAX_LENGTH = 100;

// Правила полей формы с текстами на языке панели; совпадают с проверками сервера
export const createFieldRules = (locale: Locale) => {
  const { rules } = commonDictionary[locale];
  // Текст не длиннее предела
  const text = (count: number, base = z.string()) => base.max(count, fillText(rules.tooLong, { count }));

  return {
    text,
    // Пустое допустимо: название обязательно только на включённых языках сайта, это проверяет форма
    name: text(NAME_MAX_LENGTH, z.string().trim()),
    description: text(DESCRIPTION_MAX_LENGTH),
    note: text(NOTE_MAX_LENGTH),
    slug: text(SLUG_MAX_LENGTH, z.string().trim().min(1, rules.slugRequired)).regex(SLUG_PATTERN, rules.slugPattern),
    phone: z
      .string()
      .trim()
      .min(1, rules.phoneRequired)
      .regex(/^\+?[\d\s()-]{5,25}$/, rules.phone),
    // Пустое поле даёт NaN. Тип его пропускает, отклоняет refine: иначе форма не проверила бы остальные поля
    position: z
      .number()
      .or(z.nan())
      .refine((position) => Number.isInteger(position) && position >= 1, rules.position),
  };
};
