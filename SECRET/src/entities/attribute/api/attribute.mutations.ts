import { attributeHooks } from "./attribute.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш атрибутов
export const useCreateAttribute = attributeHooks.useCreate;
export const useUpdateAttribute = attributeHooks.useUpdate;
export const useBulkUpdateAttributes = attributeHooks.useBulkUpdate;
export const useBulkDeleteAttributes = attributeHooks.useBulkDelete;
