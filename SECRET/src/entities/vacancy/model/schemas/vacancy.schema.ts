import { z } from "zod";
import { cursorPageSchema, type CursorPage } from "@/shared/api/schemas";
import { localizedMask } from "@/shared/lib/localized";
import { localizedTextShape, recordShape } from "@/shared/lib/schemas";

export const employmentTypeSchema = z.enum(["FULL_TIME", "PART_TIME", "TEMPORARY", "INTERNSHIP"]);

export type EmploymentType = z.infer<typeof employmentTypeSchema>;

export const salaryPeriodSchema = z.enum(["HOUR", "SHIFT", "MONTH"]);

export const vacancySchema = z.object({
  ...recordShape,
  slug: z.string(),
  ...localizedTextShape,
  employmentType: employmentTypeSchema,
  // В целых тенге, null — граница не указана; нет обеих — «по договорённости»
  salaryFrom: z.number().int().nullable(),
  salaryTo: z.number().int().nullable(),
  salaryPeriod: salaryPeriodSchema,
  // Кому звонить или писать
  contactName: z.string().nullable(),
  // По этому же номеру пишут в WhatsApp
  phone: z.string(),
  isEnabled: z.boolean(),
  position: z.number().int(),
});

export type Vacancy = z.infer<typeof vacancySchema>;

export const vacancyPageSchema = cursorPageSchema(vacancySchema);

export type VacancyPage = CursorPage<Vacancy>;

// Статистика по всем вакансиям, без учёта фильтров
export const vacancyMetricsSchema = z.object({
  total: z.number().int(),
  status: z.object({
    visible: z.number().int(),
    hidden: z.number().int(),
  }),
});

export type VacancyMetrics = z.infer<typeof vacancyMetricsSchema>;

// Тело запроса на создание и изменение
const vacancyInputSchema = vacancySchema.pick({
  slug: true,
  ...localizedMask("name"),
  ...localizedMask("description"),
  employmentType: true,
  salaryFrom: true,
  salaryTo: true,
  salaryPeriod: true,
  contactName: true,
  phone: true,
  isEnabled: true,
  position: true,
});

export type VacancyInput = z.infer<typeof vacancyInputSchema>;
