import { z } from "zod";
import { settingsDictionary, type Settings, type SettingsInput } from "@/entities/settings";
import { CURRENCIES } from "@/shared/config/currency";
import { LOCALES, type Locale } from "@/shared/config/locale";
import { NAME_ANIMATIONS } from "@/shared/config/name-animation";
import { createFieldRules } from "@/shared/lib/schemas";

export const createSettingsFormSchema = (panelLocale: Locale) => {
  const { rules } = settingsDictionary[panelLocale];
  const { phone } = createFieldRules(panelLocale);

  return z
  .object({
    enabledLocales: z.array(z.enum(LOCALES)).min(1, rules.noLocales),
    defaultLocale: z.enum(LOCALES),
    timeZone: z.string(),
    currency: z.enum(CURRENCIES),
    // Пустой номер — заказать на сайте нельзя
    orderPhone: phone.or(z.literal("")),
    acceptsOrders: z.boolean(),
    showReviews: z.boolean(),
    showPromotions: z.boolean(),
    showPosts: z.boolean(),
    showVacancies: z.boolean(),
    nameAnimation: z.enum(NAME_ANIMATIONS),
  })
  .superRefine((values, context) => {
    if (!values.enabledLocales.includes(values.defaultLocale)) {
      context.addIssue({ code: "custom", path: ["defaultLocale"], message: rules.defaultLocaleDisabled });
    }
  });
};

export type SettingsFormValues = z.infer<ReturnType<typeof createSettingsFormSchema>>;

// Языки — в порядке LOCALES, как бы их ни включали: сравнение «есть ли изменения» не зависит от порядка кликов
export const toFormValues = ({
  enabledLocales,
  defaultLocale,
  timeZone,
  currency,
  orderPhone,
  acceptsOrders,
  showReviews,
  showPromotions,
  showPosts,
  showVacancies,
  nameAnimation,
}: Settings): SettingsFormValues => ({
  enabledLocales: LOCALES.filter((locale) => enabledLocales.includes(locale)),
  defaultLocale,
  timeZone,
  currency,
  orderPhone: orderPhone ?? "",
  acceptsOrders,
  showReviews,
  showPromotions,
  showPosts,
  showVacancies,
  nameAnimation,
});

export const toSettingsInput = ({ orderPhone, ...values }: SettingsFormValues): SettingsInput => ({
  ...values,
  orderPhone: orderPhone.trim() || null,
});
