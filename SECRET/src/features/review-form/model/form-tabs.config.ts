import { reviewDictionary } from "@/entities/review";
import type { Locale } from "@/shared/config/locale";
import type { ReviewFormValues } from "./review-form.schema";

export type FormTab = "main" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof ReviewFormValues, FormTab>> = { reply: "main" };

// Подписи полей на языке панели для уведомления об ошибках
export const getFieldLabels = (locale: Locale): Partial<Record<keyof ReviewFormValues, string>> => ({
  reply: reviewDictionary[locale].reply,
});
