import { useStore } from "@tanstack/react-form";
import {
  attributeDictionary,
  attributeTypeSchema,
} from "@/entities/attribute";
import { LOCALES, LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { localizedKey } from "@/shared/lib/localized";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { LocalePanel, LocalizedFields } from "@/shared/ui/form/localized-fields";
import { NoteField } from "@/shared/ui/form/note-field";
import type { AttributeForm } from "../../model/use-attribute-form";

type MainTabProps = {
  form: AttributeForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
  // Атрибут уже создан: у продуктов могут быть его значения
  isTypeLocked: boolean;
};

// Название на трёх языках, заметка для себя и тип
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales, isTypeLocked }: MainTabProps) => {
  const dictionary = useDictionary(attributeDictionary);
  const typeOptions = attributeTypeSchema.options.map((value) => ({ value, label: dictionary.types[value] }));
  const type = useStore(form.store, (state) => state.values.type);

  return (
    <>
      <LocalizedFields
        form={form}
        idPrefix="attribute"
        locale={locale}
        onLocaleChange={onLocaleChange}
        enabledLocales={enabledLocales}
        namePlaceholder={attributeDictionary[locale].namePlaceholder}
      />

      <NoteField
        form={form}
        idPrefix="attribute"
        placeholder={dictionary.notePlaceholder}
        hint={dictionary.noteHint}
      />

      <Field
        label={dictionary.filter.type}
        hint={isTypeLocked ? dictionary.typeHint : dictionary.typeHints[type]}
      >
        <Segmented
          options={typeOptions}
          value={type}
          disabled={isTypeLocked}
          onChange={(value) => form.setFieldValue("type", value)}
        />
      </Field>

      {type === "NUMBER" &&
        LOCALES.map((value) => (
          <LocalePanel key={value} value={value} locale={locale}>
            <form.Field name={localizedKey("unit", value)}>
              {(field) => (
                <Field
                  label={fillText(dictionary.unitLabel, { locale: LOCALE_LABEL[value] })}
                  htmlFor={`attribute-unit-${value}`}
                  hint={dictionary.unitHint}
                >
                  <Input
                    id={`attribute-unit-${value}`}
                    value={field.state.value}
                    placeholder={dictionary.unitPlaceholder}
                    invalid={field.state.meta.errors.length > 0}
                    onChange={(event) => field.handleChange(event.target.value)}
                  />
                </Field>
              )}
            </form.Field>
          </LocalePanel>
        ))}
    </>
  );
};
