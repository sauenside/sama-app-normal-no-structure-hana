import { businessHooks } from "./business.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш филиалов
export const useCreateBusiness = businessHooks.useCreate;
export const useUpdateBusiness = businessHooks.useUpdate;
export const useBulkUpdateBusinesses = businessHooks.useBulkUpdate;
export const useBulkDeleteBusinesses = businessHooks.useBulkDelete;
