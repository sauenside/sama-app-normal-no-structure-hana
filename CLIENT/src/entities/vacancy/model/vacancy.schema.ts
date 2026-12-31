import { z } from "zod";

export const vacancySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  // Обязанности, требования и условия одним текстом
  description: z.string().nullable(),
  employmentType: z.enum(["FULL_TIME", "PART_TIME", "TEMPORARY", "INTERNSHIP"]),
  // Обе границы пустые — по договорённости
  salaryFrom: z.number().int().nullable(),
  salaryTo: z.number().int().nullable(),
  salaryPeriod: z.enum(["HOUR", "SHIFT", "MONTH"]),
  // Кого спросить
  contactName: z.string().nullable(),
  // По нему же пишут в WhatsApp
  phone: z.string(),
});

export type Vacancy = z.infer<typeof vacancySchema>;
