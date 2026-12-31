import { modifierHooks } from "./modifier.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш модификаторов
export const useCreateModifier = modifierHooks.useCreate;
export const useUpdateModifier = modifierHooks.useUpdate;
export const useBulkUpdateModifiers = modifierHooks.useBulkUpdate;
export const useBulkDeleteModifiers = modifierHooks.useBulkDelete;
