import type { VacancySortKey } from "@/entities/vacancy";
import { createSortStore } from "@/shared/lib/stores";

export const useVacancySortStore = createSortStore<VacancySortKey>({ key: "position", order: "asc" });
