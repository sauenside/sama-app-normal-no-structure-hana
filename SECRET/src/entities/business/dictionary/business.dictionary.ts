import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type BusinessDictionary } from "./ru.dictionary";

export const businessDictionary: Dictionaries<BusinessDictionary> = { kk, ru, en };
