import { businessDictionary } from "@/entities/business";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { fillText } from "@/shared/lib/formatters";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { SERVICE_CHARGE_MAX, type BusinessFormValues } from "../model/business-form.schema";

type FormField = keyof BusinessFormValues;

// Ошибки полей из ответа API: { поле формы филиала: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([
      ...localizedKeys("name"),
      ...localizedKeys("description"),
      ...localizedKeys("address"),
      "position",
      "phones",
      "email",
      "links",
      "mapUrl",
      "siteUrl",
      "schedule",
      "serviceCharge",
      "showServiceCharge",
      "wifiName",
      "wifiPassword",
      "isDefault",
      "isEnabled",
    ]),
    // В форме картинки хранятся объектами, в API — id
    logoId: "logo",
    coverId: "cover",
  },
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { errors, rules: ownRules } = businessDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        position: rules.position,
        email: ownRules.email,
        mapUrl: ownRules.url,
        siteUrl: ownRules.url,
        serviceCharge: fillText(ownRules.serviceCharge, { count: SERVICE_CHARGE_MAX }),
        wifiName: ownRules.wifiName,
        logo: rules.pictureNotFound,
        cover: rules.pictureNotFound,
      },
      codes: {
        BUSINESS_DEFAULT_REQUIRED: { isDefault: errors.BUSINESS_DEFAULT_REQUIRED },
        BUSINESS_DEFAULT_HIDDEN: { isEnabled: errors.BUSINESS_DEFAULT_HIDDEN },
      },
    };
  },
});
