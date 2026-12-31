import { z } from "zod";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask, localizedShape } from "@/shared/lib/localized";
import { localizedTextShape, recordShape } from "@/shared/lib/schemas";
import { visibilityCountsSchema, visibilitySchema } from "@/shared/lib/visibility";

// Вариант модификатора: «350 мл», «сироп»
const modifierOptionSchema = z.object({
  id: z.string(),
  ...localizedShape("name", z.string()),
  // Что вариант добавляет в продукт; null — ничего, например «350 мл»
  componentId: z.string().nullable(),
  // Доплата в тенге
  price: z.number().int(),
  // Выбран сразу, когда покупатель открывает продукт
  isDefault: z.boolean(),
  ...visibilitySchema.shape,
  position: z.number().int(),
});

export type ModifierOption = z.infer<typeof modifierOptionSchema>;

const modifierShape = {
  ...recordShape,
  ...localizedTextShape,
  ...visibilitySchema.shape,
  // Видна только в панели
  note: z.string().nullable(),
  isRequired: z.boolean(),
  // null — без ограничения
  maxSelect: z.number().int().nullable(),
  position: z.number().int(),
};

export const modifierSchema = z.object({ ...modifierShape, options: z.array(modifierOptionSchema) });

export type Modifier = z.infer<typeof modifierSchema>;

// Строка списка: вместо самих вариантов их число
const modifierListItemSchema = z.object({ ...modifierShape, optionsCount: z.number().int() });

export type ModifierListItem = z.infer<typeof modifierListItemSchema>;

export const modifierPageSchema = cursorPageSchema(modifierListItemSchema);

export type ModifierPage = CursorPage<ModifierListItem>;

// Модификатор в списке для выбора: правило и названия вариантов, чтобы не спутать одинаковые
export const modifierChoiceSchema = modifierSchema
  .pick({
    id: true,
    ...localizedMask("name"),
    note: true,
    isRequired: true,
    maxSelect: true,
    isActive: true,
    isEnabled: true,
  })
  .extend({ options: z.array(modifierOptionSchema.pick(localizedMask("name"))) });

export type ModifierChoice = z.infer<typeof modifierChoiceSchema>;

// Статистика по всем модификаторам, без учёта фильтров
export const modifierMetricsSchema = z.object({
  total: z.number().int(),
  status: visibilityCountsSchema,
  selection: z.object({
    required: z.number().int(),
    optional: z.number().int(),
  }),
});

export type ModifierMetrics = z.infer<typeof modifierMetricsSchema>;

// Тело запроса на создание и изменение. Вариант без id сервер добавит, порядок в списке — его позиция
const modifierInputSchema = modifierSchema
  .pick({
    ...localizedMask("name"),
    ...localizedMask("description"),
    note: true,
    isRequired: true,
    maxSelect: true,
    isActive: true,
    isEnabled: true,
    position: true,
  })
  .extend({ options: z.array(modifierOptionSchema.omit({ position: true }).partial({ id: true })) });

export type ModifierInput = z.infer<typeof modifierInputSchema>;
