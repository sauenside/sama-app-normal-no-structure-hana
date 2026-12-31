import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type LabelDictionary } from "./ru.dictionary";

export const labelDictionary: Dictionaries<LabelDictionary> = { kk, ru, en };
