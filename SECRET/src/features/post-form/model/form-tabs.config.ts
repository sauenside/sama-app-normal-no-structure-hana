import { postDictionary } from "@/entities/post";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import type { PostFormValues } from "./post-form.schema";

export type FormTab = "main" | "pictures" | "visibility" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "pictures", "visibility", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof PostFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("title"), ...localizedKeys("content")].map((key) => [key, "main"])),
  slug: "main",
  publishedAt: "visibility",
  pictures: "pictures",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof PostFormValues, string>> => {
  const { fields } = commonDictionary[locale];
  const dictionary = postDictionary[locale];

  return {
    ...localizedLabels("title", dictionary.title),
    ...localizedLabels("content", dictionary.content),
    slug: fields.slug,
    pictures: dictionary.tabs.pictures,
    publishedAt: dictionary.publishedAt,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: PostFormValues): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "title"),
});
