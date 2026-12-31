import { parseApiError } from "@/shared/api/schemas";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";

// Ошибки по полям формы: { slug: текст }, у строки списка — { "variants[3].sku": текст }
export type FieldErrors = Partial<Record<string, string>>;

type FieldMessages<Field extends string> = Partial<Record<Field, string>>;

type ServerFieldErrorsConfig<Field extends string> = {
  // Поле API → поле формы, например pictureId → picture; поля, которых нет в форме, пропускаются
  fields: Partial<Record<string, Field>>;
  // Списки, строки которых в форме и в запросе идут в одном порядке: ошибка встаёт у поля своей строки.
  // У остальных списков она относится ко всему списку
  rowLists?: readonly Field[];
  // Тексты на языке панели
  getMessages?: (locale: Locale) => {
    // Текст для поля, если сервер его отклонил
    fields?: FieldMessages<Field>;
    // Свой текст для поля при конкретном коде ошибки, например SLUG_TAKEN → slug
    codes?: Partial<Record<string, FieldMessages<Field>>>;
  };
};

// Путь строки в форме: variants, [3, sku] → variants[3].sku
const toRowPath = (list: string, [index, ...rest]: string[]) =>
  index === undefined ? list : [`${list}[${index}]`, ...rest].join(".");

// Ошибки полей из ответа API в виде { поле формы: текст на языке панели }
export const createServerFieldErrors =
  <Field extends string>({ fields, rowLists = [], getMessages }: ServerFieldErrorsConfig<Field>) =>
  (error: unknown, locale: Locale): FieldErrors => {
    const apiError = parseApiError(error);
    const messages = getMessages?.(locale);
    const result: FieldErrors = {};
    if (!apiError?.fields) return result;
    for (const key of Object.keys(apiError.fields)) {
      const [name, ...rest] = key.split(".");
      const field = fields[name];
      if (!field) continue;
      const path = rowLists.includes(field) ? toRowPath(field, rest) : field;
      result[path] =
        messages?.codes?.[apiError.code]?.[field] ??
        messages?.fields?.[field] ??
        commonDictionary[locale].rules.invalid;
    }
    return result;
  };

// Поля, которые в API и в форме называются одинаково
export const sameFields = <Field extends string>(keys: readonly Field[]) =>
  Object.fromEntries(keys.map((key) => [key, key])) as Record<Field, Field>;
