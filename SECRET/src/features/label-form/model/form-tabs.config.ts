import { labelDictionary } from "@/entities/label";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import type { LabelFormValues } from "./label-form.schema";

export type FormTab = "main" | "appearance" | "visibility" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "appearance", "visibility", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof LabelFormValues, FormTab>> = {
  ...Object.fromEntries(localizedKeys("name").map((key) => [key, "main"])),
  color: "appearance",
  emoji: "appearance",
  position: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof LabelFormValues, string>> => {
  const { fields } = commonDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    color: labelDictionary[locale].color,
    emoji: fields.emoji,
    position: fields.position,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: LabelFormValues): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "name"),
});
