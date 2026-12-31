import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type VacancyDictionary } from "./ru.dictionary";

export const vacancyDictionary: Dictionaries<VacancyDictionary> = { kk, ru, en };
