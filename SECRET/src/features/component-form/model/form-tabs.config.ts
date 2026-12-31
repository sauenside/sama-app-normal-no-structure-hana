import { getAppearanceIssue } from "@/entities/media";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import type { ComponentFormValues } from "./component-form.schema";

export type FormTab = "main" | "appearance" | "visibility" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "appearance", "visibility", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof ComponentFormValues, FormTab>> = {
  ...Object.fromEntries(localizedKeys("name").map((key) => [key, "main"])),
  note: "main",
  emoji: "appearance",
  picture: "appearance",
  position: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof ComponentFormValues, string>> => {
  const { fields } = commonDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    note: fields.note,
    emoji: fields.emoji,
    picture: fields.picture,
    position: fields.position,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: ComponentFormValues): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "name"),
  appearance: !!getAppearanceIssue(values),
});
