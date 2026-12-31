import { z } from "zod";
import type { AttributeOption } from "@/entities/attribute";
import { mediaDictionary, mediaSchema, mediaTypeSchema } from "@/entities/media";
import {
  WAIT_UNITS,
  WAIT_UNIT_MINUTES,
  componentUnitSchema,
  productDictionary,
  productRefSchema,
  productTypeSchema,
  productUnitSchema,
  type Product,
  type ProductInput,
  type WaitUnit,
} from "@/entities/product";
import { commonDictionary } from "@/shared/config/dictionary";
import { LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import { INCOMPLETE_DATE } from "@/shared/lib/date-input";
import { fromDecimalInput, isDecimal, toDecimalInput } from "@/shared/lib/decimal-input";
import { fillText } from "@/shared/lib/formatters";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedShape, nameWithNote } from "@/shared/lib/localized";
import { createFieldRules } from "@/shared/lib/schemas";
import { fromTimeInput, toTimeInput } from "@/shared/lib/time-input";

// Те же границы проверяет сервер
const SKU_MAX = 50;
const PRICE_DIGITS_MAX = 9;
const PICTURES_MAX = 50;
const COMPONENTS_MAX = 100;
const MODIFIERS_MAX = 50;
const RECOMMENDATIONS_MAX = 50;
const BUNDLE_GROUPS_MAX = 20;
const BUNDLE_OPTIONS_MAX = 50;
const BUNDLE_QUANTITY_MAX = 99;
const WAIT_DAYS_MAX = 365;
export const LABELS_MAX = 20;
export const VARIANTS_MAX = 200;
export const SELECTABLE_ATTRIBUTES_MAX = 5;

// Цена или доплата: только цифры, в базе для неё девять знаков
const createPriceRule = (template: string) =>
  z.string().max(PRICE_DIGITS_MAX, fillText(template, { count: PRICE_DIGITS_MAX }));

// Атрибут продукта; заполнено одно поле, какое именно, решает его тип
const attributeSchema = z.object({
  valueIds: z.array(z.string()),
  // Строка, а не число: дробную часть вводят через запятую
  number: z.string(),
  boolean: z.boolean().nullable(),
  // Покупатель сам выбирает одно из значений: из них собираются разновидности
  isSelectable: z.boolean(),
});

export type AttributeFormValues = z.infer<typeof attributeSchema>;

export type AttributesFormValues = Record<string, AttributeFormValues>;

export const EMPTY_ATTRIBUTE: AttributeFormValues = { valueIds: [], number: "", boolean: null, isSelectable: false };

const createVariantSchema = (panelLocale: Locale) => {
  const { rules } = productDictionary[panelLocale];

  return z.object({
    // null — разновидность ещё не сохранена
    id: z.string().nullable(),
    valueIds: z.array(z.string()),
    sku: z.string().trim().max(SKU_MAX, fillText(rules.variantSku, { count: SKU_MAX })),
    // Только цифры, пусто — цена продукта
    price: createPriceRule(rules.variantPrice),
    pictureId: z.string().nullable(),
    isActive: z.boolean(),
    isEnabled: z.boolean(),
  });
};

export type VariantFormValues = z.infer<ReturnType<typeof createVariantSchema>>;

const isAmountValid = (amount: string) =>
  amount.trim() === "" || (isDecimal(amount) && (fromDecimalInput(amount) ?? 0) > 0);

const createComponentSchema = (panelLocale: Locale) =>
  z.object({
    componentId: z.string(),
    // Пусто — без количества
    amount: z.string().refine(isAmountValid, productDictionary[panelLocale].rules.amount),
    unit: componentUnitSchema,
    isRemovable: z.boolean(),
  });

export type ComponentFormValues = z.infer<ReturnType<typeof createComponentSchema>>;

const modifierSchema = z.object({
  modifierId: z.string(),
  // Что в составе заменяет выбор, null — ничего
  replacedComponentId: z.string().nullable(),
});

export type ModifierFormValues = z.infer<typeof modifierSchema>;

const isQuantityValid = (quantity: string) => Number(quantity) >= 1 && Number(quantity) <= BUNDLE_QUANTITY_MAX;

// Место в наборе: один продукт входит всегда, из нескольких покупатель выбирает
const createBundleGroupSchema = (panelLocale: Locale) => {
  const { rules } = productDictionary[panelLocale];
  const optionSchema = z.object({
    product: productRefSchema,
    // Только цифры, пусто — без доплаты
    price: createPriceRule(rules.surcharge),
  });

  return z.object({
    // null — место ещё не сохранено
    id: z.string().nullable(),
    // Постоянный ключ строки: у нового места id ещё нет, а порядок меняется
    key: z.string(),
    ...localizedShape("name", createFieldRules(panelLocale).name),
    // Только цифры
    quantity: z.string().refine(isQuantityValid, fillText(rules.quantity, { count: BUNDLE_QUANTITY_MAX })),
    options: z
      .array(optionSchema)
      .max(BUNDLE_OPTIONS_MAX, fillText(rules.bundleOptions, { count: BUNDLE_OPTIONS_MAX })),
  });
};

export type BundleGroupFormValues = z.infer<ReturnType<typeof createBundleGroupSchema>>;

// У большинства составов количество в граммах
const DEFAULT_COMPONENT_UNIT = "GRAM";

// Единица — как у строки выше: обычно весь состав в одной
export const createComponent = (componentId: string, previous: ComponentFormValues | undefined): ComponentFormValues => ({
  componentId,
  amount: "",
  unit: previous?.unit ?? DEFAULT_COMPONENT_UNIT,
  isRemovable: false,
});

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);
  const { rules } = commonDictionary[panelLocale];
  const { rules: ownRules } = productDictionary[panelLocale];
  const tooMany = (count: number) => fillText(rules.tooMany, { count });
  const timeRule = z.string().refine((value) => value !== INCOMPLETE_DATE, rules.time);

  return z.object({
    type: productTypeSchema,
    // Пустая строка — ещё не выбрана
    categoryId: z.string().min(1, ownRules.category),
    slug: fields.slug,
    // true, пока адрес не меняли вручную: тогда он собирается из названия
    slugAuto: z.boolean(),
    sku: fields.text(SKU_MAX, z.string().trim()),
    ...localizedShape("name", fields.name),
    ...localizedShape("description", fields.description),
    position: fields.position,
    mediaType: mediaTypeSchema,
    // Важен, только если выбран вместо фото
    emoji: z.string(),
    // Первое фото главное
    pictures: z.array(mediaSchema).max(PICTURES_MAX, fillText(ownRules.pictures, { count: PICTURES_MAX })),
    // Только цифры, пусто — цена по запросу
    price: createPriceRule(rules.tooManyDigits),
    unit: productUnitSchema,
    // По id атрибута, здесь все: и пустые, и те, которых нет в выбранной категории
    attributes: z.record(z.string(), attributeSchema),
    variants: z.array(createVariantSchema(panelLocale)).max(VARIANTS_MAX, tooMany(VARIANTS_MAX)),
    components: z.array(createComponentSchema(panelLocale)).max(COMPONENTS_MAX, tooMany(COMPONENTS_MAX)),
    modifiers: z.array(modifierSchema).max(MODIFIERS_MAX, tooMany(MODIFIERS_MAX)),
    labelIds: z.array(z.string()).max(LABELS_MAX, tooMany(LABELS_MAX)),
    // Если такой нет среди labelIds, сервер сохранит null
    cardLabelId: z.string().nullable(),
    recommendations: z.array(productRefSchema).max(RECOMMENDATIONS_MAX, tooMany(RECOMMENDATIONS_MAX)),
    bundleGroups: z
      .array(createBundleGroupSchema(panelLocale))
      .max(BUNDLE_GROUPS_MAX, fillText(ownRules.bundleGroups, { count: BUNDLE_GROUPS_MAX })),
    // «08:00», оба пусты — доступен весь день
    availableFrom: timeRule,
    availableUntil: timeRule,
    // Только цифры, пусто — не указано
    wait: z.string(),
    waitUnit: z.enum(WAIT_UNITS),
    isActive: z.boolean(),
    isEnabled: z.boolean(),
  });
};

export type ProductFormValues = z.infer<ReturnType<typeof createFormShape>>;

// Атрибуты выбранной категории
export type GetAvailable = (categoryId: string) => AttributeOption[];

// Каких часов не хватает или что в них не так
const getHoursIssue = (
  { availableFrom, availableUntil }: ProductFormValues,
  panelLocale: Locale,
): { field: "availableFrom" | "availableUntil"; message: string } | undefined => {
  const { rules } = commonDictionary[panelLocale];
  if (!availableFrom && !availableUntil) return undefined;
  if (!availableFrom) return { field: "availableFrom", message: rules.timePair };
  if (!availableUntil) return { field: "availableUntil", message: rules.timePair };
  return availableFrom === availableUntil && availableFrom !== INCOMPLETE_DATE
    ? { field: "availableUntil", message: productDictionary[panelLocale].rules.sameHours }
    : undefined;
};

const toWaitMinutes = ({ wait, waitUnit }: Pick<ProductFormValues, "wait" | "waitUnit">) =>
  wait === "" ? null : Number(wait) * WAIT_UNIT_MINUTES[waitUnit];

const isWaitValid = (minutes: number | null) =>
  minutes === null || (minutes >= 1 && minutes <= WAIT_DAYS_MAX * WAIT_UNIT_MINUTES.DAY);

// panelLocale — язык текстов об ошибках.
// Название обязательно хотя бы на одном языке, у места в наборе — только если есть выбор
export const createProductFormSchema = (
  panelLocale: Locale,
  defaultLocale: Locale,
  getAvailable: GetAvailable,
) => {
  const { rules } = commonDictionary[panelLocale];
  const { rules: ownRules } = productDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    const addIssue = (path: (string | number)[], message: string) => context.addIssue({ code: "custom", path, message });

    if (isLocalizedEmpty(values, "name")) {
      addIssue([localizedKey("name", panelLocale)], rules.nameRequired);
    }

    if (values.mediaType === "EMOJI" && !values.emoji.trim()) {
      addIssue(["emoji"], mediaDictionary[panelLocale].rules.emoji);
    }

    const hoursIssue = getHoursIssue(values, panelLocale);
    if (hoursIssue) addIssue([hoursIssue.field], hoursIssue.message);

    if (!isWaitValid(toWaitMinutes(values))) {
      addIssue(["wait"], fillText(ownRules.wait, { count: WAIT_DAYS_MAX }));
    }

    if (values.type === "BUNDLE" && values.bundleGroups.length === 0) {
      addIssue(["bundleGroups"], ownRules.noBundleGroups);
    }
    values.bundleGroups.forEach((group, index) => {
      if (group.options.length < 2 || !isLocalizedEmpty(group, "name")) return;
      addIssue(
        ["bundleGroups", index, localizedKey("name", defaultLocale)],
        fillText(ownRules.group, {
          number: index + 1,
          locale: LOCALE_LABEL[defaultLocale],
          message: rules.nameRequired,
        }),
      );
    });

    // Атрибуты другой категории не проверяем: их не видно и они не отправляются
    for (const attribute of getAvailable(values.categoryId)) {
      const number = values.attributes[attribute.id]?.number.trim();
      if (number && !isDecimal(number)) {
        addIssue(["attributes", attribute.id], `${nameWithNote(attribute, panelLocale)}: ${ownRules.number}`);
      }
    }

    const usedSkus = new Set([values.sku.trim()]);
    values.variants.forEach(({ sku }, index) => {
      const text = sku.trim();
      if (text && usedSkus.has(text)) {
        addIssue(["variants", index, "sku"], fillText(ownRules.repeatedSku, { sku: text }));
      }
      usedSkus.add(text);
    });
  });
};

const toAttributesFormValues = (attributes: AttributeOption[], product: Product | undefined): AttributesFormValues => {
  if (!product) return Object.fromEntries(attributes.map(({ id }) => [id, EMPTY_ATTRIBUTE]));

  const variantValues = product.variants.flatMap(({ values }) => values);
  const selectableIds = new Set(variantValues.map(({ attributeId }) => attributeId));
  const usedValueIds = new Set(
    [...product.attributes.flatMap(({ values }) => values), ...variantValues].map(({ id }) => id),
  );

  return Object.fromEntries(
    attributes.map(({ id, values }) => {
      const saved = product.attributes.find(({ attribute }) => attribute.id === id);
      return [
        id,
        {
          valueIds: values.map((value) => value.id).filter((valueId) => usedValueIds.has(valueId)),
          number: toDecimalInput(saved?.number ?? null),
          boolean: saved?.boolean ?? null,
          isSelectable: selectableIds.has(id),
        },
      ];
    }),
  );
};

// 2880 минут → «2» и дни: самая крупная единица, в которой число целое
const toWaitFormValues = (minutes: number | null): { wait: string; waitUnit: WaitUnit } => {
  if (minutes === null) return { wait: "", waitUnit: "MINUTE" };
  const waitUnit = WAIT_UNITS.findLast((unit) => minutes % WAIT_UNIT_MINUTES[unit] === 0) ?? "MINUTE";
  return { wait: String(minutes / WAIT_UNIT_MINUTES[waitUnit]), waitUnit };
};

// С чего начинается новый продукт
export type ProductDefaults = {
  position: number;
  // Пустая — категорию выберут в форме
  categoryId: string;
};

export const toFormValues = (
  product: Product | undefined,
  defaults: ProductDefaults,
  attributes: AttributeOption[],
): ProductFormValues =>
  product
    ? {
        type: product.type,
        categoryId: product.categoryId,
        slug: product.slug,
        slugAuto: false,
        sku: product.sku ?? "",
        ...localizedFields("name", (key) => product[key]),
        ...localizedFields("description", (key) => product[key] ?? ""),
        position: product.position,
        mediaType: product.mediaType,
        emoji: product.emoji ?? "",
        pictures: product.pictures,
        price: product.price === null ? "" : String(product.price),
        unit: product.unit,
        attributes: toAttributesFormValues(attributes, product),
        variants: product.variants.map(({ values, sku, price, ...variant }) => ({
          id: variant.id,
          valueIds: values.map(({ id }) => id),
          sku: sku ?? "",
          price: price === null ? "" : String(price),
          pictureId: variant.pictureId,
          isActive: variant.isActive,
          isEnabled: variant.isEnabled,
        })),
        components: product.components.map(({ component, amount, unit, isRemovable }) => ({
          componentId: component.id,
          amount: toDecimalInput(amount),
          unit: unit ?? DEFAULT_COMPONENT_UNIT,
          isRemovable,
        })),
        modifiers: product.modifiers.map(({ modifier, replacedComponentId }) => ({
          modifierId: modifier.id,
          replacedComponentId,
        })),
        labelIds: product.labels.map(({ id }) => id),
        cardLabelId: product.cardLabelId,
        recommendations: product.recommendations,
        bundleGroups: product.bundleGroups.map(({ id, quantity, options, ...group }) => ({
          id,
          key: id,
          ...localizedFields("name", (key) => group[key] ?? ""),
          quantity: String(quantity),
          options: options.map((option) => ({ ...option, price: option.price === 0 ? "" : String(option.price) })),
        })),
        availableFrom: toTimeInput(product.availableFrom),
        availableUntil: toTimeInput(product.availableUntil),
        ...toWaitFormValues(product.wait),
        isActive: product.isActive,
        isEnabled: product.isEnabled,
      }
    : {
        type: "SIMPLE",
        categoryId: defaults.categoryId,
        slug: "",
        slugAuto: true,
        sku: "",
        ...localizedFields("name", () => ""),
        ...localizedFields("description", () => ""),
        position: defaults.position,
        mediaType: "PICTURE",
        emoji: "",
        pictures: [],
        price: "",
        unit: "PIECE",
        attributes: toAttributesFormValues(attributes, product),
        variants: [],
        components: [],
        modifiers: [],
        labelIds: [],
        cardLabelId: null,
        recommendations: [],
        bundleGroups: [],
        availableFrom: "",
        availableUntil: "",
        ...toWaitFormValues(null),
        isActive: true,
        isEnabled: true,
      };

export const toPrice = (price: string) => (price === "" ? null : Number(price));

export const isAttributeFilled = ({ valueIds, number, boolean }: AttributeFormValues) =>
  valueIds.length > 0 || number.trim() !== "" || boolean !== null;

// Пустые описание и артикул сервер хранит как null.
// available — атрибуты выбранной категории: остальные сервер не примет
export const toProductInput = (
  {
    pictures,
    attributes,
    variants,
    components,
    recommendations,
    bundleGroups,
    wait,
    waitUnit,
    slugAuto: _slugAuto,
    ...values
  }: ProductFormValues,
  available: AttributeOption[],
): ProductInput => ({
  ...values,
  slug: values.slug.trim(),
  sku: values.sku.trim(),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  price: toPrice(values.price),
  emoji: values.mediaType === "EMOJI" ? values.emoji.trim() : null,
  pictureIds: pictures.map((picture) => picture.id),
  availableFrom: fromTimeInput(values.availableFrom),
  availableUntil: fromTimeInput(values.availableUntil),
  wait: toWaitMinutes({ wait, waitUnit }),
  recommendationIds: recommendations.map((product) => product.id),
  bundleGroups: bundleGroups.map(({ id, key: _key, quantity, options, ...group }) => ({
    id: id ?? undefined,
    // Без выбора название и доплата не нужны, хотя в форме могли остаться
    ...localizedFields("name", (key) => (options.length > 1 ? group[key].trim() : "")),
    quantity: Number(quantity),
    options: options.map(({ product, price }) => ({
      productId: product.id,
      price: options.length > 1 ? Number(price) : 0,
    })),
  })),
  attributes: available.flatMap(({ id }) => {
    const attribute = attributes[id] ?? EMPTY_ATTRIBUTE;
    // Значения, которые выбирает покупатель, уходят в разновидностях
    if (attribute.isSelectable || !isAttributeFilled(attribute)) return [];
    const { valueIds, number, boolean } = attribute;
    return [{ attributeId: id, valueIds, number: fromDecimalInput(number), boolean }];
  }),
  variants: variants.map(({ id, sku, price, pictureId, ...variant }) => ({
    ...variant,
    id: id ?? undefined,
    sku: sku.trim(),
    price: toPrice(price),
    // Фото могли убрать из галереи уже после выбора
    pictureId: pictures.some((picture) => picture.id === pictureId) ? pictureId : null,
  })),
  components: components.map(({ amount, unit, ...component }) => ({
    ...component,
    amount: fromDecimalInput(amount),
    // Единица без количества ничего не значит
    unit: amount.trim() === "" ? null : unit,
  })),
});
