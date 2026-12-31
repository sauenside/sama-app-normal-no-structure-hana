import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type ComponentDictionary } from "./ru.dictionary";

export const componentDictionary: Dictionaries<ComponentDictionary> = { kk, ru, en };
