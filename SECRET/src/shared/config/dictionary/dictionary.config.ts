import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type CommonDictionary } from "./ru.dictionary";

export const commonDictionary: Dictionaries<CommonDictionary> = { kk, ru, en };
