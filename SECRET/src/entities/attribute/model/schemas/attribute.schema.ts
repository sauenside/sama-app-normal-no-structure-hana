import { z } from "zod";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask, localizedShape } from "@/shared/lib/localized";
import { recordShape } from "@/shared/lib/schemas";

// LIST — готовые варианты, COLOR — варианты с цветом, NUMBER — число с единицей, BOOLEAN — да или нет
export const attributeTypeSchema = z.enum(["LIST", "COLOR", "NUMBER", "BOOLEAN"]);

export type AttributeType = z.infer<typeof attributeTypeSchema>;

// Значение атрибута: «чёрный», «хлопок», «42»
const attributeValueSchema = z.object({
  id: z.string(),
  ...localizedShape("name", z.string()),
  // Есть только у типа COLOR, вид #rrggbb
  color: z.string().nullable(),
  position: z.number().int(),
});

export type AttributeValue = z.infer<typeof attributeValueSchema>;

export const attributeSchema = z.object({
  ...recordShape,
  ...localizedShape("name", z.string()),
  // Видна только в панели
  note: z.string().nullable(),
  type: attributeTypeSchema,
  // Есть только у типа NUMBER
  ...localizedShape("unit", z.string().nullable()),
  isFilterable: z.boolean(),
  isEnabled: z.boolean(),
  position: z.number().int(),
  // Какие категории выбрали этот атрибут: выбирают в форме категории
  categories: z.array(z.object({ id: z.string(), ...localizedShape("name", z.string()) })),
  values: z.array(attributeValueSchema),
});

export type Attribute = z.infer<typeof attributeSchema>;

// Строка списка: в values только первые значения, их общее число — в valuesCount
const attributeListItemSchema = attributeSchema.extend({ valuesCount: z.number().int() });

export type AttributeListItem = z.infer<typeof attributeListItemSchema>;

export const attributePageSchema = cursorPageSchema(attributeListItemSchema);

export type AttributePage = CursorPage<AttributeListItem>;

// Атрибут в списке для выбора, вместе со всеми значениями
export const attributeOptionSchema = attributeSchema
  .pick({ id: true, ...localizedMask("name"), note: true, type: true, ...localizedMask("unit"), isEnabled: true })
  .extend({ values: z.array(attributeValueSchema.omit({ position: true })) });

export type AttributeOption = z.infer<typeof attributeOptionSchema>;

// Статистика по всем атрибутам, без учёта фильтров
export const attributeMetricsSchema = z.object({
  total: z.number().int(),
  status: z.object({
    visible: z.number().int(),
    hidden: z.number().int(),
  }),
  filterable: z.number().int(),
});

export type AttributeMetrics = z.infer<typeof attributeMetricsSchema>;

// Тело запроса на создание и изменение. Значение без id сервер добавит, порядок в списке — его позиция
const attributeInputSchema = attributeSchema
  .pick({
    ...localizedMask("name"),
    ...localizedMask("unit"),
    note: true,
    isFilterable: true,
    isEnabled: true,
    position: true,
  })
  .extend({
    // Только при создании: потом тип не меняется
    type: attributeTypeSchema.optional(),
    values: z.array(attributeValueSchema.omit({ position: true }).partial({ id: true })),
  });

export type AttributeInput = z.infer<typeof attributeInputSchema>;
