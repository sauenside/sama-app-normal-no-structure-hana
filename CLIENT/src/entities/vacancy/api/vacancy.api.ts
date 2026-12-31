import { z } from "zod";
import { request, requestOne } from "@/shared/api/client";
import type { Locale } from "@/shared/config/locale";
import { remember } from "@/shared/lib/remember";
import { vacancySchema } from "../model/vacancy.schema";

export const getVacancies = (locale: Locale) =>
  remember(`vacancies:${locale}`, () => request("/vacancies", z.array(vacancySchema), { locale }));

// По адресу страницы или id; null — набор закрыт
export const getVacancy = (key: string, locale: Locale) =>
  remember(`vacancy:${locale}:${key}`, () =>
    requestOne(`/vacancies/${encodeURIComponent(key)}`, vacancySchema, { locale }),
  );
