import { z } from "zod";
import { appearanceInputShape, appearanceShape } from "@/entities/media/@x/category";
import { localizedMask } from "@/shared/lib/localized";
import { localizedTextShape, recordShape } from "@/shared/lib/schemas";
import { visibilitySchema } from "@/shared/lib/visibility";

// Категория в строке списка: все языки, видимость и счётчики
export const categoryRowSchema = z.object({
  ...recordShape,

  ...localizedTextShape,

  ...visibilitySchema.shape,

  parentId: z.string().nullable(),

  position: z.number().int(),

  ...appearanceShape,

  childrenCount: z.number().int(),
  // У корневой — вместе с продуктами подкатегорий
  productsCount: z.number().int(),
});

// Собственные атрибуты категории; подкатегория получает ещё и атрибуты родителя
const attributeIdsShape = { attributeIds: z.array(z.string()) };

export const categorySchema = categoryRowSchema.extend(attributeIdsShape);

export type Category = z.infer<typeof categorySchema>;

// Поля родителя для пути «Молочные продукты ›» в плоском списке и для проверки «скрыта через родителя»
const parentMask = { id: true, ...localizedMask("name"), isActive: true, isEnabled: true } as const;

export const categoryParentSchema = categoryRowSchema.pick(parentMask);

export type CategoryParent = z.infer<typeof categoryParentSchema>;

// Категория для выбора в фильтрах и формах: названия, эмодзи и атрибуты
const categoryNodeSchema = categorySchema.pick({ ...parentMask, emoji: true, attributeIds: true });

// Корневая вместе с подкатегориями: родителем бывает только она, а продукт кладут и в подкатегорию
export const categoryRootSchema = categoryNodeSchema.extend({ children: z.array(categoryNodeSchema) });

export type CategoryRoot = z.infer<typeof categoryRootSchema>;

const categoryRefSchema = categorySchema.pick({ id: true, ...localizedMask("name"), isEnabled: true });

// Категория продукта вместе с родителем: для пути «Напитки › Кофе» и проверки, видят ли её покупатели
export const categoryPathSchema = categoryRefSchema.extend({ parent: categoryRefSchema.nullable() });

export type CategoryPath = z.infer<typeof categoryPathSchema>;

// Тело запроса на создание и изменение
const categoryInputSchema = categorySchema
  .pick({
    ...localizedMask("name"),
    ...localizedMask("description"),
    isActive: true,
    isEnabled: true,
    parentId: true,
    position: true,
    attributeIds: true,
  })
  .extend(appearanceInputShape);

export type CategoryInput = z.infer<typeof categoryInputSchema>;
