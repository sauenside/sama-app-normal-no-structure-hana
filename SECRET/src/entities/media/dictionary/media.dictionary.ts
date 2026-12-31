import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type MediaDictionary } from "./ru.dictionary";

export const mediaDictionary: Dictionaries<MediaDictionary> = { kk, ru, en };
