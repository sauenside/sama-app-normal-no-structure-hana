import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type PostDictionary } from "./ru.dictionary";

export const postDictionary: Dictionaries<PostDictionary> = { kk, ru, en };
