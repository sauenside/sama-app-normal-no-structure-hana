import { z } from "zod";
import {
  employmentTypeSchema,
  salaryPeriodSchema,
  vacancyDictionary,
  type Vacancy,
  type VacancyInput,
} from "@/entities/vacancy";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { fillText } from "@/shared/lib/formatters";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedShape } from "@/shared/lib/localized";
import { createFieldRules } from "@/shared/lib/schemas";

// Те же границы проверяет сервер
const DESCRIPTION_MAX = 5000;
const CONTACT_NAME_MAX = 100;
const SALARY_DIGITS_MAX = 9;

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);
  // Только цифры, пусто — граница не указана
  const salaryRule = z
    .string()
    .refine(
      (value) => value === "" || (Number(value) >= 1 && value.length <= SALARY_DIGITS_MAX),
      fillText(vacancyDictionary[panelLocale].rules.salary, { count: SALARY_DIGITS_MAX }),
    );

  return z.object({
    slug: fields.slug,
    // true, пока адрес не меняли вручную: тогда он собирается из названия
    slugAuto: z.boolean(),
    ...localizedShape("name", fields.name),
    ...localizedShape("description", fields.text(DESCRIPTION_MAX)),
    position: fields.position,
    employmentType: employmentTypeSchema,
    salaryFrom: salaryRule,
    salaryTo: salaryRule,
    salaryPeriod: salaryPeriodSchema,
    contactName: fields.text(CONTACT_NAME_MAX),
    phone: fields.phone,
    isEnabled: z.boolean(),
  });
};

export type VacancyFormValues = z.infer<ReturnType<typeof createFormShape>>;

export const isSalaryRangeValid = ({ salaryFrom, salaryTo }: Pick<VacancyFormValues, "salaryFrom" | "salaryTo">) =>
  !salaryFrom || !salaryTo || Number(salaryTo) >= Number(salaryFrom);

// panelLocale — язык текстов об ошибках. Название обязательно хотя бы на одном языке
export const createVacancyFormSchema = (panelLocale: Locale) => {
  const { rules } = commonDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    if (isLocalizedEmpty(values, "name")) {
      context.addIssue({ code: "custom", path: [localizedKey("name", panelLocale)], message: rules.nameRequired });
    }
    if (!isSalaryRangeValid(values)) {
      context.addIssue({ code: "custom", path: ["salaryTo"], message: vacancyDictionary[panelLocale].rules.salaryRange });
    }
  });
};

export const toFormValues = (vacancy: Vacancy | undefined, defaultPosition: number): VacancyFormValues => ({
  slug: vacancy?.slug ?? "",
  slugAuto: !vacancy,
  ...localizedFields("name", (key) => vacancy?.[key] ?? ""),
  ...localizedFields("description", (key) => vacancy?.[key] ?? ""),
  position: vacancy?.position ?? defaultPosition,
  employmentType: vacancy?.employmentType ?? "FULL_TIME",
  salaryFrom: String(vacancy?.salaryFrom ?? ""),
  salaryTo: String(vacancy?.salaryTo ?? ""),
  salaryPeriod: vacancy?.salaryPeriod ?? "MONTH",
  contactName: vacancy?.contactName ?? "",
  phone: vacancy?.phone ?? "",
  isEnabled: vacancy?.isEnabled ?? true,
});

const toSalary = (value: string) => (value ? Number(value) : null);

// Незаполненное сервер хранит как null
export const toVacancyInput = ({ slugAuto: _slugAuto, ...values }: VacancyFormValues): VacancyInput => ({
  ...values,
  slug: values.slug.trim(),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  salaryFrom: toSalary(values.salaryFrom),
  salaryTo: toSalary(values.salaryTo),
  contactName: values.contactName.trim() || null,
  phone: values.phone.trim(),
});
