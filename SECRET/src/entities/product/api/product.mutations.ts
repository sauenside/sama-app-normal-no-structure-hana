import { productHooks } from "./product.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш продуктов
export const useCreateProduct = productHooks.useCreate;
export const useUpdateProduct = productHooks.useUpdate;
export const useBulkUpdateProducts = productHooks.useBulkUpdate;
export const useBulkDeleteProducts = productHooks.useBulkDelete;

// Продукты и всё, где они есть, изменили в обход этих мутаций
export const useInvalidateProducts = productHooks.useInvalidate;
