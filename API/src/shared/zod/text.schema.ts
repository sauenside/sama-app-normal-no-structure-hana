import { z } from "zod";

// Пустое допустимо: обязательность по включённым языкам сайта проверяет сервис
export const nameSchema = z.string().trim().max(100);

// Необязательный текст: пустая строка то же, что null
export const optionalTextSchema = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullable()
    .optional()
    .transform((value) => (value === "" ? null : value));

export const descriptionSchema = optionalTextSchema(1000);

// Заметка для себя, видна только в админке
export const noteSchema = optionalTextSchema(100);

export const searchSchema = z
  .string()
  .trim()
  .max(100)
  .optional()
  .transform((value) => value || undefined);
