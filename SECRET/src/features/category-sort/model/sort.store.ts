import type { CategorySortKey } from "@/entities/category";
import { createSortStore } from "@/shared/lib/stores";

export const useCategorySortStore = createSortStore<CategorySortKey>({ key: "position", order: "asc" });
