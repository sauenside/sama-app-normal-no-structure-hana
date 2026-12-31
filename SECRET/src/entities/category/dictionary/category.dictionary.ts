import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type CategoryDictionary } from "./ru.dictionary";

export const categoryDictionary: Dictionaries<CategoryDictionary> = { kk, ru, en };
