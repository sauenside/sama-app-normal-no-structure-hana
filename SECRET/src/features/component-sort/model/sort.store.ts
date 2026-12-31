import type { ComponentSortKey } from "@/entities/component";
import { createSortStore } from "@/shared/lib/stores";

export const useComponentSortStore = createSortStore<ComponentSortKey>({ key: "position", order: "asc" });
