import { categoryDictionary } from "@/entities/category";
import { getAppearanceIssue } from "@/entities/media";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import type { CategoryFormValues } from "./category-form.schema";

export type FormTab = "main" | "placement" | "appearance" | "attributes" | "visibility" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "placement", "appearance", "attributes", "visibility", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof CategoryFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  parentId: "placement",
  emoji: "appearance",
  picture: "appearance",
  attributeIds: "attributes",
  position: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof CategoryFormValues, string>> => {
  const { fields, pages } = commonDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    ...localizedLabels("description", fields.description),
    parentId: categoryDictionary[locale].parent,
    emoji: fields.emoji,
    picture: fields.picture,
    attributeIds: pages.attributes,
    position: fields.position,
  };
};

// Оранжевая точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: CategoryFormValues): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "name"),
  appearance: !!getAppearanceIssue(values),
});
