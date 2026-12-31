import { modifierDictionary } from "@/entities/modifier";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty, repeatedLocales } from "@/shared/lib/localized";
import { hasTooManyDefaults, isLimitValid, type ModifierFormValues } from "./modifier-form.schema";

export type FormTab = "main" | "options" | "rules" | "visibility" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "options", "rules", "visibility", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof ModifierFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  note: "main",
  options: "options",
  limitCount: "rules",
  position: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof ModifierFormValues, string>> => {
  const { fields } = commonDictionary[locale];
  const dictionary = modifierDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    ...localizedLabels("description", fields.description),
    note: fields.note,
    options: dictionary.tabs.options,
    limitCount: dictionary.limitCount,
    position: fields.position,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: ModifierFormValues): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "name"),
  options:
    values.options.length === 0 ||
    values.options.some(
      (option, index) =>
        isLocalizedEmpty(option, "name") ||
        repeatedLocales(values.options, index, "name").length > 0,
    ) ||
    hasTooManyDefaults(values),
  rules: !isLimitValid(values),
});
