import type { Locale } from "@/shared/config/locale";
import { countLabel } from "@/shared/lib/formatters";
import { attributeDictionary } from "../dictionary/attribute.dictionary";

// «3 значения»
export const valuesCountLabel = (count: number, locale: Locale) =>
  countLabel(count, attributeDictionary[locale].valueNouns, locale);
