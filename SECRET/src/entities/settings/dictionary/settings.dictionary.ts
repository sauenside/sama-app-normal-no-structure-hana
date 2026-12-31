import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type SettingsDictionary } from "./ru.dictionary";

export const settingsDictionary: Dictionaries<SettingsDictionary> = { kk, ru, en };
