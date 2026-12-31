import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type AttributeDictionary } from "./ru.dictionary";

export const attributeDictionary: Dictionaries<AttributeDictionary> = { kk, ru, en };
