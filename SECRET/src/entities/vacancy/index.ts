// Модель
export {
  employmentTypeSchema,
  salaryPeriodSchema,
  type Vacancy,
  type VacancyInput,
} from "./model/schemas";
export { EMPLOYMENT_TYPES, SALARY_PERIODS } from "./model/vacancy.config";
export { salaryLabel } from "./model/salary-label";

// Тексты на трёх языках
export { vacancyDictionary } from "./dictionary/vacancy.dictionary";

// API
export * from "./api";
