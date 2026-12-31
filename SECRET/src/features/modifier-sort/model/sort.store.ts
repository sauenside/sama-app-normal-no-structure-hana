import type { ModifierSortKey } from "@/entities/modifier";
import { createSortStore } from "@/shared/lib/stores";

export const useModifierSortStore = createSortStore<ModifierSortKey>({ key: "position", order: "asc" });
