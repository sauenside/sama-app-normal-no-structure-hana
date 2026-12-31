import { z } from "zod";
import { appearanceShape, mediaShape, pictureSchema } from "@/shared/api/schemas";

const unitSchema = z.enum(["PIECE", "GRAM", "KILOGRAM", "MILLILITER", "LITER", "METER"]);

// Количество компонента в составе: «хлопок 95 %»
const componentUnitSchema = z.enum([...unitSchema.options, "PERCENT"]);

const labelSchema = z.object({ id: z.string(), name: z.string(), emoji: z.string().nullable(), color: z.string() });

// Цена по акции
const saleSchema = z.object({ price: z.number().int(), promotionId: z.string() }).nullable();

const priceShape = {
  // null — цена по запросу
  price: z.number().int().nullable(),
  sale: saleSchema,
};

// Одинаковое у карточки и у страницы продукта. Чего в схемах нет, то в браузер не уходит
const baseShape = {
  id: z.string(),
  type: z.enum(["SIMPLE", "BUNDLE"]),
  slug: z.string(),
  name: z.string(),
  ...appearanceShape,
  ...priceShape,
  // У разновидностей цены разные, это самая низкая
  isPriceFrom: z.boolean(),
  unit: unitSchema,
  // На сколько набор дешевле тех же продуктов по отдельности
  savings: z.object({ amount: z.number().int(), isFrom: z.boolean() }).nullable(),
  // Можно ли заказать прямо сейчас
  isActive: z.boolean(),
  // Часы, null — доступен весь день
  availability: z.object({ from: z.string(), until: z.string(), isOpen: z.boolean() }).nullable(),
  // Сколько ждать после заказа, в минутах, null — не указано
  wait: z.number().int().nullable(),
  labels: z.array(labelSchema),
};

// Убирать из состава сразу нечего, поэтому API об этом не пишет
const defaultCompositionSchema = z.object({
  optionIds: z.array(z.string()),
  removedIds: z.array(z.string()).default([]),
});

export const productListItemSchema = z.object({
  ...baseShape,
  ...mediaShape,
  category: z.object({ id: z.string() }),
  // С чем продукт кладут в корзину прямо с карточки. null — сначала нужно выбрать размер, модификатор, продукт набора
  defaultChoice: defaultCompositionSchema
    .extend({
      variantId: z.string().nullable(),
      bundle: z.array(defaultCompositionSchema.extend({ groupId: z.string(), productId: z.string() })),
    })
    .nullable(),
  // Для поиска: название, а потом категории и метки, всё сразу на всех языках
  searchName: z.string(),
  searchKeywords: z.string(),
  // Метка поверх фото, null — её нет
  cardLabel: labelSchema.nullable(),
});

export type ProductListItem = z.infer<typeof productListItemSchema>;

const componentSchema = z.object({
  id: z.string(),
  name: z.string(),
  ...mediaShape,
  isAllergen: z.boolean(),
});

const compositionShape = {
  components: z.array(
    componentSchema.extend({
      amount: z.number().nullable(),
      unit: componentUnitSchema.nullable(),
      // Покупатель может попросить без него
      isRemovable: z.boolean(),
    }),
  ),
  modifiers: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      description: z.string().nullable(),
      isRequired: z.boolean(),
      // null — сколько угодно
      maxSelect: z.number().int().nullable(),
      isActive: z.boolean(),
      // Что из состава заменяет выбранный вариант
      replacedComponentId: z.string().nullable(),
      options: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          price: z.number().int(),
          isDefault: z.boolean(),
          isActive: z.boolean(),
          component: componentSchema.nullable(),
        }),
      ),
    }),
  ),
};

const attributeValueSchema = z.object({ id: z.string(), name: z.string(), color: z.string().nullable() });

export const productSchema = z.object({
  ...baseShape,
  description: z.string().nullable(),
  promotions: z.array(z.object({ id: z.string(), name: z.string() })),
  pictures: z.array(pictureSchema),
  // Характеристики: «плотность 180 г/м²»
  attributes: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      unit: z.string().nullable(),
      values: z.array(attributeValueSchema),
      number: z.number().nullable(),
      boolean: z.boolean().nullable(),
    }),
  ),
  // Из чего складывается разновидность: цвет, размер
  variantAttributes: z.array(z.object({ id: z.string(), name: z.string(), values: z.array(attributeValueSchema) })),
  variants: z.array(
    z.object({
      id: z.string(),
      valueIds: z.array(z.string()),
      pictureId: z.string().nullable(),
      isActive: z.boolean(),
      ...priceShape,
    }),
  ),
  ...compositionShape,
  // Места в наборе: продукт один или покупатель выбирает из нескольких
  bundleGroups: z.array(
    z.object({
      id: z.string(),
      name: z.string().nullable(),
      quantity: z.number().int(),
      options: z.array(
        z.object({
          // Доплата к цене набора
          price: z.number().int(),
          product: z.object({
            id: z.string(),
            name: z.string(),
            ...mediaShape,
            isActive: z.boolean(),
            ...compositionShape,
          }),
        }),
      ),
    }),
  ),
  recommendations: z.array(productListItemSchema),
});

export type Product = z.infer<typeof productSchema>;

export type Composition = Pick<Product, "components" | "modifiers">;

export type Modifier = Product["modifiers"][number];

export type Variant = Product["variants"][number];

