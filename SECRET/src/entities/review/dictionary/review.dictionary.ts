import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type ReviewDictionary } from "./ru.dictionary";

export const reviewDictionary: Dictionaries<ReviewDictionary> = { kk, ru, en };
