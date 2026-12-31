import type { Vacancy } from "@/shared/database";
import { pickLocalized, pickLocalizedOrAny, type Locale } from "@/shared/i18n";

export const toClientVacancy = (vacancy: Vacancy, locale: Locale) => ({
  id: vacancy.id,
  slug: vacancy.slug,
  // Название на выключенном раньше языке могло остаться пустым
  name: pickLocalizedOrAny(vacancy, "name", locale),
  description: pickLocalized(vacancy, "description", locale),
  employmentType: vacancy.employmentType,
  salaryFrom: vacancy.salaryFrom,
  salaryTo: vacancy.salaryTo,
  salaryPeriod: vacancy.salaryPeriod,
  contactName: vacancy.contactName,
  phone: vacancy.phone,
});
