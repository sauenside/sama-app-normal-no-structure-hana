import { settingsDictionary } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import type { SettingsFormValues } from "../model/settings-form.schema";

// Ошибки полей из ответа API: { поле формы настроек: текст }
export const toServerFieldErrors = createServerFieldErrors<keyof SettingsFormValues>({
  fields: sameFields<keyof SettingsFormValues>([
    "enabledLocales",
    "defaultLocale",
    "timeZone",
    "currency",
    "orderPhone",
    "acceptsOrders",
    "showReviews",
    "showPromotions",
    "showPosts",
    "showVacancies",
    "nameAnimation",
  ]),
  getMessages: (locale) => ({
    fields: { orderPhone: commonDictionary[locale].rules.phone },
    codes: {
      SETTINGS_DEFAULT_LOCALE_DISABLED: { enabledLocales: settingsDictionary[locale].defaultLocaleLocked },
    },
  }),
});
