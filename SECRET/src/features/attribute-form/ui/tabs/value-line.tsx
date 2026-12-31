import { attributeDictionary } from "@/entities/attribute";
import { LOCALES, type Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { localizedKey, pickLocalized } from "@/shared/lib/localized";
import { ColorInput } from "@/shared/ui/controls/color-input";
import { Input } from "@/shared/ui/controls/input";
import { EditableLine } from "@/shared/ui/form/editable-list";
import type { ValueFormValues } from "../../model/attribute-form.schema";
import type { AttributeForm } from "../../model/use-attribute-form";

type ValueLineProps = {
  form: AttributeForm;
  value: ValueFormValues;
  index: number;
  isLast: boolean;
  isColor: boolean;
  locale: Locale;
  defaultLocale: Locale;
};

// Одно значение: название, у цвета ещё и сам цвет, порядок и удаление
export const ValueLine = ({ form, value, index, isLast, isColor, locale, defaultLocale }: ValueLineProps) => {
  const dictionary = useDictionary(attributeDictionary);

  return (
    <EditableLine
      // Поля всех языков смонтированы, виден выбранный: иначе ошибка поля другого языка терялась бы
      field={LOCALES.map((other) => (
        <form.Field key={other} name={`values[${index}].${localizedKey("name", other)}`}>
          {(field) => (
            <Input
              hidden={other !== locale}
              value={field.state.value}
              // Перевода нет: покупатель увидит название на другом языке
              placeholder={pickLocalized(value, "name", defaultLocale) ?? dictionary.valueName}
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          )}
        </form.Field>
      ))}
      valueField={
        isColor && (
          <ColorInput value={value.color} onChange={(color) => form.setFieldValue(`values[${index}].color`, color)} />
        )
      }
      order={{
        isFirst: index === 0,
        isLast,
        onMoveUp: () => form.swapFieldValues("values", index, index - 1),
        onMoveDown: () => form.swapFieldValues("values", index, index + 1),
      }}
      onRemove={() => form.removeFieldValue("values", index)}
    />
  );
};
