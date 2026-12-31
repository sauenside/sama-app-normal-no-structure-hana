"use client";

import { useStore } from "@tanstack/react-form";
import { commonDictionary } from "@/shared/config/dictionary";
import { LOCALES, type Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import type { AnyForm } from "@/shared/lib/form";
import { localizedKey } from "@/shared/lib/localized";
import { Input } from "../../controls/input";
import { Textarea } from "../../controls/textarea";
import { Field } from "../field";
import { LocaleSwitch } from "../locale-switch";
import { LocalePanel } from "./locale-panel";

type NameField = { key: string; label: string; missingHint: string };

type DescriptionField = { key: string; label: string; rows: number };

type LocalizedFieldsProps = {
  // Форма с полями nameRu/Kk/En и, если есть описание, descriptionRu/Kk/En
  form: AnyForm;
  // Если у записи вместо названия и описания, например, заголовок и текст
  nameField?: NameField;
  descriptionField?: DescriptionField;
  idPrefix: string;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  // Включённые на сайте языки, у остальных в списке пометка
  enabledLocales: readonly Locale[];
  // Пример на том языке, на котором сейчас вводят
  namePlaceholder?: string;
  // Без него у записи только название
  descriptionPlaceholder?: string;
  // Например, собрать slug из названия
  onNameChange?: () => void;
};

// Название и, если есть, описание на трёх языках: язык выбирается в строке подписи «название», незаполненные
// помечены в списке языков. Достаточно одного языка, остальное проверяет форма при сохранении
export const LocalizedFields = ({
  form,
  nameField: ownNameField,
  descriptionField: ownDescriptionField,
  idPrefix,
  locale,
  onLocaleChange,
  enabledLocales,
  namePlaceholder,
  descriptionPlaceholder,
  onNameChange,
}: LocalizedFieldsProps) => {
  const common = useDictionary(commonDictionary);
  const nameField = ownNameField ?? { key: "name", label: common.fields.name, missingHint: common.noName };
  const descriptionField = ownDescriptionField ?? { key: "description", label: common.fields.description, rows: 3 };
  const values = useStore(form.store, (state) => state.values);
  const getHint = (value: Locale) => {
    if (!enabledLocales.includes(value)) return common.localeDisabled;
    return values[localizedKey(nameField.key, value)].trim() ? undefined : nameField.missingHint;
  };

  const localeSwitch = <LocaleSwitch locale={locale} onLocaleChange={onLocaleChange} getHint={getHint} />;

  return LOCALES.map((value) => (
    <LocalePanel key={value} value={value} locale={locale}>
      <form.Field name={localizedKey(nameField.key, value)}>
        {(field) => (
          <Field label={nameField.label} htmlFor={`${idPrefix}-${nameField.key}-${value}`} aside={localeSwitch}>
            <Input
              id={`${idPrefix}-${nameField.key}-${value}`}
              value={field.state.value}
              placeholder={namePlaceholder}
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => {
                field.handleChange(event.target.value);
                onNameChange?.();
              }}
            />
          </Field>
        )}
      </form.Field>
      {descriptionPlaceholder && (
        <form.Field name={localizedKey(descriptionField.key, value)}>
          {(field) => (
            <Field label={descriptionField.label} htmlFor={`${idPrefix}-${descriptionField.key}-${value}`}>
              <Textarea
                id={`${idPrefix}-${descriptionField.key}-${value}`}
                rows={descriptionField.rows}
                value={field.state.value}
                placeholder={descriptionPlaceholder}
                invalid={field.state.meta.errors.length > 0}
                onChange={(event) => field.handleChange(event.target.value)}
              />
            </Field>
          )}
        </form.Field>
      )}
    </LocalePanel>
  ));
};
