import { vacancyDictionary } from "@/entities/vacancy";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import { isSalaryRangeValid, type VacancyFormValues } from "./vacancy-form.schema";

export type FormTab = "main" | "terms" | "contacts" | "visibility" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "terms", "contacts", "visibility", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof VacancyFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  slug: "main",
  salaryFrom: "terms",
  salaryTo: "terms",
  contactName: "contacts",
  phone: "contacts",
  position: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof VacancyFormValues, string>> => {
  const { fields } = commonDictionary[locale];
  const dictionary = vacancyDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    ...localizedLabels("description", fields.description),
    slug: fields.slug,
    salaryFrom: dictionary.salaryFrom,
    salaryTo: dictionary.salaryTo,
    phone: fields.phone,
    contactName: dictionary.contactName,
    position: fields.position,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: VacancyFormValues): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "name"),
  terms: !isSalaryRangeValid(values),
  contacts: values.phone.trim() === "",
});
