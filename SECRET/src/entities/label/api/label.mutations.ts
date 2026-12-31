import { labelHooks } from "./label.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш меток
export const useCreateLabel = labelHooks.useCreate;
export const useUpdateLabel = labelHooks.useUpdate;
export const useBulkUpdateLabels = labelHooks.useBulkUpdate;
export const useBulkDeleteLabels = labelHooks.useBulkDelete;
