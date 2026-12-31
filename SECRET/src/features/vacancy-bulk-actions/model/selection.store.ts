import type { Vacancy } from "@/entities/vacancy";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", ...localizedKeys("name")] as const satisfies readonly (keyof Vacancy)[];

export type SelectedVacancy = Pick<Vacancy, (typeof SELECTED_KEYS)[number]>;

export const useVacancySelection = createSelectionStore<SelectedVacancy>();

export const toSelectedVacancy = (vacancy: SelectedVacancy): SelectedVacancy => pick(vacancy, SELECTED_KEYS);
