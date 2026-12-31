import { componentHooks } from "./component.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш компонентов
export const useCreateComponent = componentHooks.useCreate;
export const useUpdateComponent = componentHooks.useUpdate;
export const useBulkUpdateComponents = componentHooks.useBulkUpdate;
export const useBulkDeleteComponents = componentHooks.useBulkDelete;
