import type { Locale } from "@/shared/config/locale";

// Одни и те же тексты на всех языках: { kk: {…}, ru: {…}, en: {…} }
export type Dictionaries<TTexts> = Record<Locale, TTexts>;
