import type { Dictionaries } from "./dictionaries.types";
import { useLocale } from "./locale.provider";

// Тексты на языке панели: useDictionary(categoryDictionary)
export const useDictionary = <TTexts>(dictionaries: Dictionaries<TTexts>) => dictionaries[useLocale()];
