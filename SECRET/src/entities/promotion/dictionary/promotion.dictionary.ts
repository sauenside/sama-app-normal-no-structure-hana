import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type PromotionDictionary } from "./ru.dictionary";

export const promotionDictionary: Dictionaries<PromotionDictionary> = { kk, ru, en };
