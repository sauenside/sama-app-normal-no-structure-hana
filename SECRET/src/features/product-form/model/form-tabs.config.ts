import { productDictionary, type ProductType } from "@/entities/product";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import type { ProductFormValues } from "./product-form.schema";

export type FormTab =
  | "main"
  | "appearance"
  | "labels"
  | "attributes"
  | "price"
  | "components"
  | "modifiers"
  | "bundle"
  | "recommendations"
  | "visibility"
  | "info";

export const FORM_TABS: readonly FormTab[] = [
  "main",
  "appearance",
  "labels",
  "attributes",
  "price",
  "components",
  "modifiers",
  "bundle",
  "recommendations",
  "visibility",
  "info",
];

// Вкладка есть только у продукта этого вида
export const TAB_TYPE: Partial<Record<FormTab, ProductType>> = {
  attributes: "SIMPLE",
  components: "SIMPLE",
  modifiers: "SIMPLE",
  bundle: "BUNDLE",
};

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof ProductFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  categoryId: "main",
  slug: "main",
  sku: "main",
  wait: "main",
  mediaType: "appearance",
  emoji: "appearance",
  pictures: "appearance",
  labelIds: "labels",
  attributes: "attributes",
  price: "price",
  variants: "price",
  components: "components",
  modifiers: "modifiers",
  bundleGroups: "bundle",
  recommendations: "recommendations",
  position: "visibility",
  availableFrom: "visibility",
  availableUntil: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof ProductFormValues, string>> => {
  const { fields, pages } = commonDictionary[locale];
  const dictionary = productDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    ...localizedLabels("description", fields.description),
    categoryId: dictionary.category,
    slug: fields.slug,
    sku: dictionary.sku,
    wait: dictionary.wait,
    emoji: fields.emoji,
    pictures: dictionary.pictures,
    labelIds: dictionary.labels,
    attributes: pages.attributes,
    price: dictionary.price,
    variants: dictionary.variants,
    components: dictionary.tabs.components,
    modifiers: pages.modifiers,
    bundleGroups: dictionary.tabs.bundle,
    recommendations: dictionary.tabs.recommendations,
    position: fields.position,
    availableFrom: dictionary.from,
    availableUntil: dictionary.until,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: ProductFormValues): Partial<Record<FormTab, boolean>> => ({
  main: values.categoryId === "" || isLocalizedEmpty(values, "name"),
  appearance: values.mediaType === "EMOJI" && !values.emoji.trim(),
  bundle: values.bundleGroups.length === 0,
});
