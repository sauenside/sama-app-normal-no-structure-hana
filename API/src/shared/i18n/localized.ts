import type { z } from "zod";
import { AppError } from "../errors";
import { LOCALES, type Locale } from "./locale";

const LOCALE_FIELD_SUFFIX = { kk: "Kk", ru: "Ru", en: "En" } as const satisfies Record<Locale, string>;

type LocaleFieldSuffix = (typeof LOCALE_FIELD_SUFFIX)[Locale];

export type LocalizedField<Base extends string> = `${Base}${LocaleFieldSuffix}`;

export const localizedField = <Base extends string>(base: Base, locale: Locale) =>
  `${base}${LOCALE_FIELD_SUFFIX[locale]}` as LocalizedField<Base>;

export const localizedFields = <Base extends string>(base: Base) =>
  LOCALES.map((locale) => localizedField(base, locale));

export const pickLocalized = <Base extends string, T extends Record<LocalizedField<Base>, unknown>>(
  record: T,
  base: Base,
  locale: Locale,
): T[LocalizedField<Base>] => record[localizedField(base, locale)];

// Поле на каждый язык: localizedShape("name", schema) → { nameKk, nameRu, nameEn }
export const localizedShape = <Base extends string, S extends z.ZodType>(base: Base, schema: S) =>
  Object.fromEntries(localizedFields(base).map((field) => [field, schema])) as Record<LocalizedField<Base>, S>;

// Значение на нужном языке; пустое — на первом заполненном. Для полей, обязательных не на всех языках
export const pickLocalizedOrAny = <Base extends string, T extends Record<LocalizedField<Base>, string | null>>(
  record: T,
  base: Base,
  locale: Locale,
) => [locale, ...LOCALES].map((other) => pickLocalized(record, base, other)).find((value) => value?.trim()) ?? "";

// Порядок по названию на нужном языке: { nameKk: "asc" }; без языка — по русскому
export const orderByLocalized = <Base extends string>(base: Base, order: "asc" | "desc", locale: Locale = "ru") =>
  ({ [localizedField(base, locale)]: order }) as Partial<Record<LocalizedField<Base>, "asc" | "desc">>;

type LocalizedText<Base extends string> = Partial<Record<LocalizedField<Base>, string | null>>;

// Ни на одном языке ничего не написано. Одного языка хватает: где перевода нет, витрина покажет другой
export const isLocalizedEmpty = <Base extends string>(record: LocalizedText<Base>, base: Base) =>
  localizedFields(base).every((field) => !record[field]?.trim());

// Есть ли в списке одинаковые значения на каком-нибудь языке, без учёта регистра и лишних пробелов. Пустые не сравниваются
export const hasRepeatedLocalized = <Base extends string>(
  items: readonly Record<LocalizedField<Base>, string>[],
  base: Base,
) =>
  LOCALES.some((locale) => {
    const values = items
      .map((item) => pickLocalized(item, base, locale).trim().replace(/\s+/g, " ").toLowerCase())
      .filter(Boolean);
    return new Set(values).size < values.length;
  });

export const assertLocalizedFilled = <Base extends string>(record: LocalizedText<Base>, base: Base) => {
  if (isLocalizedEmpty(record, base)) throw AppError.validation({ [base]: "required in at least one language" });
};

// То же для вложенного списка, ошибка с номером строки: { "options.0.name": "…" }
export const assertItemsLocalizedFilled = <Base extends string>(
  items: readonly LocalizedText<Base>[],
  path: string,
  base: Base,
) => {
  const wrongIndex = items.findIndex((item) => isLocalizedEmpty(item, base));
  if (wrongIndex !== -1) {
    throw AppError.validation({ [`${path}.${wrongIndex}.${base}`]: "required in at least one language" });
  }
};
