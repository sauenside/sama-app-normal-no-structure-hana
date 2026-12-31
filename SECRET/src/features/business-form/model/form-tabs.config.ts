import { businessDictionary } from "@/entities/business";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import type { BusinessFormValues } from "./business-form.schema";

export type FormTab =
  | "main"
  | "appearance"
  | "contacts"
  | "links"
  | "schedule"
  | "service"
  | "visibility"
  | "info";

export const FORM_TABS: readonly FormTab[] = [
  "main",
  "appearance",
  "contacts",
  "links",
  "schedule",
  "service",
  "visibility",
  "info",
];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof BusinessFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  logo: "appearance",
  cover: "appearance",
  ...Object.fromEntries(localizedKeys("address").map((key) => [key, "contacts"])),
  phones: "contacts",
  email: "contacts",
  mapUrl: "contacts",
  siteUrl: "contacts",
  links: "links",
  schedule: "schedule",
  serviceCharge: "service",
  showServiceCharge: "service",
  wifiName: "service",
  wifiPassword: "service",
  isDefault: "visibility",
  isEnabled: "visibility",
  position: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof BusinessFormValues, string>> => {
  const { fields, showToCustomers } = commonDictionary[locale];
  const dictionary = businessDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    ...localizedLabels("description", fields.description),
    logo: dictionary.logo,
    cover: dictionary.cover,
    phones: dictionary.phones,
    email: dictionary.email,
    ...localizedLabels("address", dictionary.address),
    mapUrl: dictionary.mapUrl,
    siteUrl: dictionary.siteUrl,
    links: dictionary.tabs.links,
    schedule: dictionary.tabs.schedule,
    serviceCharge: dictionary.serviceCharge,
    showServiceCharge: dictionary.showServiceCharge,
    wifiName: dictionary.wifiName,
    wifiPassword: dictionary.wifiPassword,
    isDefault: dictionary.isDefault,
    isEnabled: showToCustomers,
    position: fields.position,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: BusinessFormValues): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "name"),
});
