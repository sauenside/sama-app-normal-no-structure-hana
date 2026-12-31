import { categoryHooks } from "./category.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш категорий
export const useCreateCategory = categoryHooks.useCreate;
export const useUpdateCategory = categoryHooks.useUpdate;
export const useBulkUpdateCategories = categoryHooks.useBulkUpdate;
export const useBulkDeleteCategories = categoryHooks.useBulkDelete;
