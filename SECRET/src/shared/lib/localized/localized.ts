import type { z } from "zod";
import { commonDictionary } from "@/shared/config/dictionary";
import { LOCALES, LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "../formatters";

// Поле на каждый язык: name → nameRu, nameKk, nameEn
export type LocalizedKey<Base extends string> = `${Base}${Capitalize<Locale>}`;

// ("name", "ru") → "nameRu"
export const localizedKey = <Base extends string>(base: Base, locale: Locale) =>
  `${base}${locale.charAt(0).toUpperCase()}${locale.slice(1)}` as LocalizedKey<Base>;

export const localizedKeys = <Base extends string>(base: Base) =>
  LOCALES.map((locale) => localizedKey(base, locale));

// Объект с полем на каждый язык: localizedFields("name", () => "") → { nameRu: "", nameKk: "", nameEn: "" }.
// Языки не перечисляются руками: новый язык в config/locale появится везде сам
export const localizedFields = <Base extends string, V>(base: Base, value: (key: LocalizedKey<Base>, locale: Locale) => V) =>
  Object.fromEntries(
    LOCALES.map((locale) => {
      const key = localizedKey(base, locale);
      return [key, value(key, locale)];
    }),
  ) as Record<LocalizedKey<Base>, V>;

// Схема zod на каждый язык: { ...localizedShape("name", schema) } → { nameRu, nameKk, nameEn }
export const localizedShape = <Base extends string, S extends z.ZodType>(base: Base, schema: S) =>
  localizedFields(base, () => schema);

// Маска для zod .pick(): { ...localizedMask("name") } → { nameRu: true, nameKk: true, nameEn: true }
export const localizedMask = <Base extends string>(base: Base) => localizedFields(base, () => true as const);

// Подпись поля на каждом языке: { nameRu: «название русский», nameKk: «название қазақша», … }
export const localizedLabels = <Base extends string>(base: Base, label: string) =>
  localizedFields(base, (_, locale) => `${label} ${LOCALE_LABEL[locale]}`);

type Localized<Base extends string> = Partial<Record<LocalizedKey<Base>, string | null>>;

// Нет перевода — показываем русский, а если нет и его, то английский
const FALLBACK_LOCALES: readonly Locale[] = ["ru", "en", "kk"];

// Значение на нужном языке как есть; если его нет — на первом заполненном из FALLBACK_LOCALES
export const pickLocalized = <Base extends string>(record: Localized<Base>, base: Base, locale: Locale) =>
  [locale, ...FALLBACK_LOCALES].map((other) => record[localizedKey(base, other)]?.trim()).find(Boolean);

// Название записи для панели. Регистр — TEXT_CASE.name
export const displayName = (record: Localized<"name">, locale: Locale) =>
  formatText(pickLocalized(record, "name", locale) ?? commonDictionary[locale].nameless, TEXT_CASE.name);

// Название с заметкой для себя: «размер, для обуви» отличается от «размер, для одежды»
export const nameWithNote = (record: Localized<"name"> & { note: string | null }, locale: Locale) =>
  [displayName(record, locale), record.note].filter(Boolean).join(", ");

// Всё, по чему запись находят в меню: названия на всех языках и заметка
export const searchText = (record: Localized<"name"> & { note?: string | null }) =>
  [...localizedKeys("name").map((key) => record[key]), record.note].filter(Boolean).join("\n");

// Где используется запись: «Обувь, Одежда» или «нигде»
export const usageLabel = (records: Localized<"name">[], locale: Locale) =>
  records.map((record) => displayName(record, locale)).join(", ") ||
  formatText(commonDictionary[locale].nowhere, TEXT_CASE.label);

// Ни на одном языке ничего не написано. Одного языка хватает: где перевода нет, показываем другой
export const isLocalizedEmpty = <Base extends string>(values: Localized<Base>, base: Base) =>
  localizedKeys(base).every((key) => !values[key]?.trim());

// Языки, на которых значение записи уже есть у одной из записей выше неё, без учёта регистра и лишних пробелов
export const repeatedLocales = <Base extends string>(
  records: readonly Record<LocalizedKey<Base>, string>[],
  index: number,
  base: Base,
) =>
  LOCALES.filter((locale) => {
    const [value, ...others] = [records[index], ...records.slice(0, index)].map((record) =>
      record[localizedKey(base, locale)].trim().replace(/\s+/g, " ").toLowerCase(),
    );
    return value !== "" && others.includes(value);
  });
