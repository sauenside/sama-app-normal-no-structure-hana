import { postHooks } from "./post.queries";

// Мутации из фабрики: после успеха сбрасывают весь кэш публикаций
export const useCreatePost = postHooks.useCreate;
export const useUpdatePost = postHooks.useUpdate;
export const useBulkUpdatePosts = postHooks.useBulkUpdate;
export const useBulkDeletePosts = postHooks.useBulkDelete;
