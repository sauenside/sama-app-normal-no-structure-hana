import type { Locale } from "@/shared/config/locale";

// Какую форму взять для числа, решает Intl.PluralRules. Если такой нет, подходит other
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

// 1 категория, 2 категории, 5 категорий; на казахском форма одна, на английском две
export const plural = (count: number, forms: PluralForms, locale: Locale) =>
  forms[new Intl.PluralRules(locale).select(count)] ?? forms.other;

// (3, формы «категории») → «3 категории»
export const countLabel = (count: number, forms: PluralForms, locale: Locale) =>
  `${count} ${plural(count, forms, locale)}`;
