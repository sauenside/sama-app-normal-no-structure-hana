import { z } from "zod";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask, localizedShape } from "@/shared/lib/localized";
import { recordShape } from "@/shared/lib/schemas";

// Отметка на карточке продукта: «новинка», «хит», «острое»
export const labelSchema = z.object({
  ...recordShape,
  ...localizedShape("name", z.string()),
  emoji: z.string().nullable(),
  // Фон вида #rrggbb
  color: z.string(),
  isEnabled: z.boolean(),
  position: z.number().int(),
});

export type Label = z.infer<typeof labelSchema>;

export const labelPageSchema = cursorPageSchema(labelSchema);

export type LabelPage = CursorPage<Label>;

// Метка в списке для выбора
export const labelOptionSchema = labelSchema.pick({
  id: true,
  ...localizedMask("name"),
  emoji: true,
  color: true,
  isEnabled: true,
});

export type LabelOption = z.infer<typeof labelOptionSchema>;

// Статистика по всем меткам, без учёта фильтров
export const labelMetricsSchema = z.object({
  total: z.number().int(),
  status: z.object({
    visible: z.number().int(),
    hidden: z.number().int(),
  }),
});

export type LabelMetrics = z.infer<typeof labelMetricsSchema>;

// Тело запроса на создание и изменение
const labelInputSchema = labelSchema.pick({
  ...localizedMask("name"),
  emoji: true,
  color: true,
  isEnabled: true,
  position: true,
});

export type LabelInput = z.infer<typeof labelInputSchema>;
