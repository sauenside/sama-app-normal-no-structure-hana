import { z } from "zod";
import { EmploymentType, SalaryPeriod } from "@/shared/database";
import { localizedShape } from "@/shared/i18n";
import {
  createZodDto,
  MONEY_MAX,
  nameSchema,
  optionalTextSchema,
  phoneSchema,
  positionSchema,
  slugSchema,
} from "@/shared/zod";

// null — граница не указана
const salarySchema = z.number().int().min(1).max(MONEY_MAX).nullable().optional();

export const createVacancySchema = z.strictObject({
  slug: slugSchema,
  ...localizedShape("name", nameSchema),
  // Длиннее обычного описания: здесь и обязанности, и требования, и условия
  ...localizedShape("description", optionalTextSchema(5000)),
  employmentType: z.enum(EmploymentType).optional(),
  // Что «до» не меньше «от», проверяет сервис: при изменении может прийти только одно из полей
  salaryFrom: salarySchema,
  salaryTo: salarySchema,
  salaryPeriod: z.enum(SalaryPeriod).optional(),
  contactName: optionalTextSchema(100),
  phone: phoneSchema,
  isEnabled: z.boolean().optional(),
  // Без позиции вакансия встаёт последней
  position: positionSchema.optional(),
});

export class CreateVacancyDto extends createZodDto(createVacancySchema) {}
