import { z } from "zod";
import {
  LINK_LABEL,
  LINK_TYPES,
  WEEKDAYS,
  businessDictionary,
  type Business,
  type BusinessInput,
  type LinkType,
} from "@/entities/business";
import { mediaSchema } from "@/entities/media";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { INCOMPLETE_DATE } from "@/shared/lib/date-input";
import { fillText } from "@/shared/lib/formatters";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedShape } from "@/shared/lib/localized";
import { createFieldRules } from "@/shared/lib/schemas";
import { fromTimeInput, toTimeInput } from "@/shared/lib/time-input";
import { isUrl, toUrl } from "@/shared/lib/url";

// Те же границы проверяет сервер
export const PHONES_MAX = 10;
const ADDRESS_MAX = 200;
const WIFI_NAME_MAX = 32;
const WIFI_PASSWORD_MAX = 63;
export const SERVICE_CHARGE_MAX = 100;

const isEmptyOrUrl = (value: string) => value.trim() === "" || isUrl(value);

// Время «08:00», пусто в обоих полях — выходной
const dayShape = z.object({ opensAt: z.string(), closesAt: z.string() });

export type DayFormValues = z.infer<typeof dayShape>;

const DAY_OFF: DayFormValues = { opensAt: "", closesAt: "" };

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);
  const { rules: ownRules } = businessDictionary[panelLocale];
  const urlRule = z.string().refine(isEmptyOrUrl, ownRules.url);

  return z.object({
    ...localizedShape("name", fields.name),
    ...localizedShape("description", fields.description),
    ...localizedShape("address", fields.text(ADDRESS_MAX)),
    position: fields.position,
    logo: mediaSchema.nullable(),
    cover: mediaSchema.nullable(),
    // Пустые строки не сохраняются
    phones: z.array(z.string()),
    email: z.email(ownRules.email).or(z.literal("")),
    // Ссылка на каждую соцсеть, пусто — её нет
    links: z.record(z.enum(LINK_TYPES), z.string()),
    mapUrl: urlRule,
    siteUrl: urlRule,
    // Семь дней с понедельника
    schedule: z.array(dayShape),
    // Только цифры, пусто — не берут
    serviceCharge: z
      .string()
      .refine(
        (value) => value === "" || (Number(value) >= 1 && Number(value) <= SERVICE_CHARGE_MAX),
        fillText(ownRules.serviceCharge, { count: SERVICE_CHARGE_MAX }),
      ),
    showServiceCharge: z.boolean(),
    wifiName: fields.text(WIFI_NAME_MAX),
    wifiPassword: fields.text(WIFI_PASSWORD_MAX),
    isDefault: z.boolean(),
    isEnabled: z.boolean(),
  });
};

export type BusinessFormValues = z.infer<ReturnType<typeof createFormShape>>;

const getDayIssue = ({ opensAt, closesAt }: DayFormValues, panelLocale: Locale) => {
  const { rules } = commonDictionary[panelLocale];
  if ([opensAt, closesAt].includes(INCOMPLETE_DATE)) return rules.time;
  return (opensAt === "") !== (closesAt === "") ? rules.timePair : undefined;
};

// panelLocale — язык текстов об ошибках. Название обязательно хотя бы на одном языке
// У строк списков нет своей подписи в уведомлении, поэтому она стоит в самом тексте ошибки
export const createBusinessFormSchema = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);
  const { rules } = commonDictionary[panelLocale];
  const { rules: ownRules, weekdays } = businessDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    const addIssue = (path: (string | number)[], message: string) => context.addIssue({ code: "custom", path, message });

    if (isLocalizedEmpty(values, "name")) {
      addIssue([localizedKey("name", panelLocale)], rules.nameRequired);
    }
    values.phones.forEach((phone, index) => {
      if (phone.trim() && !fields.phone.safeParse(phone).success) {
        addIssue(["phones", index], fillText(ownRules.phone, { number: index + 1, message: rules.phone }));
      }
    });
    for (const type of LINK_TYPES) {
      if (!isEmptyOrUrl(values.links[type])) addIssue(["links", type], `${LINK_LABEL[type]}: ${ownRules.url}`);
    }
    values.schedule.forEach((day, index) => {
      const issue = getDayIssue(day, panelLocale);
      if (!issue) return;
      const field = day.opensAt === "" || day.opensAt === INCOMPLETE_DATE ? "opensAt" : "closesAt";
      addIssue(["schedule", index, field], `${weekdays[WEEKDAYS[index]]}: ${issue}`);
    });
    if (values.wifiPassword.trim() && !values.wifiName.trim()) addIssue(["wifiName"], ownRules.wifiName);
  });
};

type FormDefaults = {
  position: number;
  // Первый филиал сразу становится филиалом по умолчанию
  isDefault: boolean;
};

export const toFormValues = (business: Business | undefined, defaults: FormDefaults): BusinessFormValues => ({
  ...localizedFields("name", (key) => business?.[key] ?? ""),
  ...localizedFields("description", (key) => business?.[key] ?? ""),
  ...localizedFields("address", (key) => business?.[key] ?? ""),
  position: business?.position ?? defaults.position,
  logo: business?.logo ?? null,
  cover: business?.cover ?? null,
  // Поле для первого номера открыто сразу
  phones: business?.phones.length ? business.phones : [""],
  email: business?.email ?? "",
  links: Object.fromEntries(
    LINK_TYPES.map((type) => [type, business?.links.find((link) => link.type === type)?.url ?? ""]),
  ) as Record<LinkType, string>,
  mapUrl: business?.mapUrl ?? "",
  siteUrl: business?.siteUrl ?? "",
  schedule: WEEKDAYS.map((weekday) => {
    const day = business?.schedule.find((item) => item.weekday === weekday);
    return day ? { opensAt: toTimeInput(day.opensAt), closesAt: toTimeInput(day.closesAt) } : DAY_OFF;
  }),
  serviceCharge: String(business?.serviceCharge ?? ""),
  showServiceCharge: business?.showServiceCharge ?? true,
  wifiName: business?.wifiName ?? "",
  wifiPassword: business?.wifiPassword ?? "",
  isDefault: business?.isDefault ?? defaults.isDefault,
  isEnabled: business?.isEnabled ?? true,
});

// Незаполненное сервер хранит как null, а пустые строки списков не получает
export const toBusinessInput = ({ logo, cover, ...values }: BusinessFormValues): BusinessInput => ({
  ...values,
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  ...localizedFields("address", (key) => values[key].trim()),
  logoId: logo?.id ?? null,
  coverId: cover?.id ?? null,
  phones: values.phones.map((phone) => phone.trim()).filter(Boolean),
  email: values.email || null,
  links: LINK_TYPES.map((type) => ({ type, url: toUrl(values.links[type]) })).filter(({ url }) => url),
  mapUrl: toUrl(values.mapUrl) || null,
  siteUrl: toUrl(values.siteUrl) || null,
  schedule: values.schedule.flatMap((day, index) => {
    const [opensAt, closesAt] = [fromTimeInput(day.opensAt), fromTimeInput(day.closesAt)];
    return opensAt === null || closesAt === null ? [] : [{ weekday: WEEKDAYS[index], opensAt, closesAt }];
  }),
  serviceCharge: values.serviceCharge ? Number(values.serviceCharge) : null,
  wifiName: values.wifiName.trim() || null,
  wifiPassword: values.wifiPassword.trim() || null,
});
