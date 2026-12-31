import { attributeDictionary } from "@/entities/attribute";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import { isValuesReady, type AttributeFormValues } from "./attribute-form.schema";

export type FormTab = "main" | "values" | "visibility" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "values", "visibility", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof AttributeFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("unit")].map((key) => [key, "main"])),
  note: "main",
  newValue: "values",
  values: "values",
  position: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof AttributeFormValues, string>> => {
  const { fields } = commonDictionary[locale];
  const dictionary = attributeDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    note: fields.note,
    ...localizedLabels("unit", dictionary.unit),
    newValue: dictionary.values,
    position: fields.position,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (
  values: AttributeFormValues,
  defaultLocale: Locale,
): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "name"),
  values: !isValuesReady(values, defaultLocale),
});
