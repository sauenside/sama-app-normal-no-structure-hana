import { useStore } from "@tanstack/react-form";
import { Plus } from "lucide-react";
import { attributeDictionary } from "@/entities/attribute";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE, ICON_STROKE } from "@/shared/config/icon";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import { Input } from "@/shared/ui/controls/input";
import { EditableLines } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { FieldAction } from "@/shared/ui/form/field-action";
import { LocaleSwitch } from "@/shared/ui/form/locale-switch";
import { withNewValues } from "../../model/attribute-form.schema";
import type { AttributeForm } from "../../model/use-attribute-form";
import { ValueLine } from "./value-line";

type ValuesTabProps = {
  form: AttributeForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  // На этом языке добавляются новые значения, его же подсказываем, пока нет перевода
  defaultLocale: Locale;
};

// Значения в том порядке, в котором их увидит покупатель
export const ValuesTab = ({ form, locale, onLocaleChange, defaultLocale }: ValuesTabProps) => {
  const dictionary = useDictionary(attributeDictionary);
  const common = useDictionary(commonDictionary);
  const values = useStore(form.store, (state) => state.values.values);
  const isColor = useStore(form.store, (state) => state.values.type === "COLOR");

  const addValues = () => {
    form.setFieldValue("values", withNewValues(form.state.values, defaultLocale));
    form.setFieldValue("newValue", "");
  };

  return (
    <>
      <form.Field name="newValue">
        {(field) => (
          <Field
            label={dictionary.addValues}
            htmlFor="attribute-new-value"
            hint={dictionary.addValuesHint}
          >
            <FieldAction
              action={
                <Button onClick={addValues}>
                  <Plus size={ICON_SIZE.medium} strokeWidth={ICON_STROKE.bold} />
                  {common.add}
                </Button>
              }
            >
              <Input
                id="attribute-new-value"
                value={field.state.value}
                placeholder={isColor ? dictionary.colorsPlaceholder : dictionary.valuesPlaceholder}
                invalid={field.state.meta.errors.length > 0}
                onChange={(event) => field.handleChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  // Enter добавляет значения, а не отправляет форму
                  event.preventDefault();
                  addValues();
                }}
              />
            </FieldAction>
          </Field>
        )}
      </form.Field>

      {values.length > 0 && (
        <Field
          label={isColor ? dictionary.nameAndColor : dictionary.values}
          aside={
            <LocaleSwitch
              locale={locale}
              onLocaleChange={onLocaleChange}
            />
          }
        >
          <EditableLines>
            {values.map((value, index) => (
              <ValueLine
                key={value.key}
                form={form}
                value={value}
                index={index}
                isLast={index === values.length - 1}
                isColor={isColor}
                locale={locale}
                defaultLocale={defaultLocale}
              />
            ))}
          </EditableLines>
        </Field>
      )}
    </>
  );
};
