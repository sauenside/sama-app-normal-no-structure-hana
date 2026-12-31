import type { Dictionaries } from "@/shared/i18n";
import { en } from "./en.dictionary";
import { kk } from "./kk.dictionary";
import { ru, type ProductDictionary } from "./ru.dictionary";

export const productDictionary: Dictionaries<ProductDictionary> = { kk, ru, en };
