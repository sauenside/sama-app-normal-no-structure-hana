import { z } from "zod";

// Пара флагов видимости, общая для категорий и продуктов, в значениях API:
// isEnabled: false убирает запись с витрины, isActive: false оставляет её видимой, но закрытой («Закрыта»)
export const visibilitySchema = z.object({
  isActive: z.boolean(),
  isEnabled: z.boolean(),
});

export type Visibility = z.infer<typeof visibilitySchema>;

// Счётчики по статусам для статистики
export const visibilityCountsSchema = z.object({
  available: z.number().int(),
  unavailable: z.number().int(),
  hidden: z.number().int(),
});
