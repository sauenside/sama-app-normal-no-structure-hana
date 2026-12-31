import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type ModifierDictionary } from "./ru.dictionary";

export const modifierDictionary: Dictionaries<ModifierDictionary> = { kk, ru, en };
