import type { PostSortKey } from "@/entities/post";
import { createSortStore } from "@/shared/lib/stores";

// Сначала новые
export const usePostSortStore = createSortStore<PostSortKey>({ key: "publishedAt", order: "desc" });
