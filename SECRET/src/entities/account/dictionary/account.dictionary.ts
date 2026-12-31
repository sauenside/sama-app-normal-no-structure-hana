import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type AccountDictionary } from "./ru.dictionary";

export const accountDictionary: Dictionaries<AccountDictionary> = { kk, ru, en };
