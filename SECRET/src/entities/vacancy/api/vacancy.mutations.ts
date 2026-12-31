import { vacancyHooks } from "./vacancy.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш вакансий
export const useCreateVacancy = vacancyHooks.useCreate;
export const useUpdateVacancy = vacancyHooks.useUpdate;
export const useBulkUpdateVacancies = vacancyHooks.useBulkUpdate;
export const useBulkDeleteVacancies = vacancyHooks.useBulkDelete;
