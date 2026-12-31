import type { Locale } from "../locale";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type Dictionary } from "./ru.dictionary";

export const DICTIONARIES: Record<Locale, Dictionary> = { kk, ru, en };
