import { z } from "zod";
import { appearanceInputShape, appearanceShape } from "@/entities/media/@x/component";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask, localizedShape } from "@/shared/lib/localized";
import { recordShape } from "@/shared/lib/schemas";

// Из чего состоит продукт: «эспрессо», «молоко», «хлопок»
export const componentSchema = z.object({
  ...recordShape,
  ...localizedShape("name", z.string()),
  // Видна только в панели
  note: z.string().nullable(),
  ...appearanceShape,
  isAllergen: z.boolean(),
  isEnabled: z.boolean(),
  position: z.number().int(),
  // В каких модификаторах есть вариант с этим компонентом: пока они есть, удалить его нельзя
  modifiers: z.array(z.object({ id: z.string(), ...localizedShape("name", z.string()) })),
});

export type Component = z.infer<typeof componentSchema>;

export const componentPageSchema = cursorPageSchema(componentSchema);

export type ComponentPage = CursorPage<Component>;

// Компонент в списке для выбора
export const componentOptionSchema = componentSchema.pick({
  id: true,
  ...localizedMask("name"),
  note: true,
  mediaType: true,
  emoji: true,
  picture: true,
  isAllergen: true,
  isEnabled: true,
});

export type ComponentOption = z.infer<typeof componentOptionSchema>;

// Статистика по всем компонентам, без учёта фильтров
export const componentMetricsSchema = z.object({
  total: z.number().int(),
  status: z.object({
    visible: z.number().int(),
    hidden: z.number().int(),
  }),
  allergens: z.number().int(),
});

export type ComponentMetrics = z.infer<typeof componentMetricsSchema>;

// Тело запроса на создание и изменение
const componentInputSchema = componentSchema
  .pick({
    ...localizedMask("name"),
    note: true,
    isAllergen: true,
    isEnabled: true,
    position: true,
  })
  .extend(appearanceInputShape);

export type ComponentInput = z.infer<typeof componentInputSchema>;
