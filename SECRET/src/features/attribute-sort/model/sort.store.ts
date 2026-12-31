import type { AttributeSortKey } from "@/entities/attribute";
import { createSortStore } from "@/shared/lib/stores";

export const useAttributeSortStore = createSortStore<AttributeSortKey>({ key: "position", order: "asc" });
