import { productDictionary } from "@/entities/product";
import { useDictionary } from "@/shared/i18n";
import { DateTimeInput } from "@/shared/ui/controls/date-time-input";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import type { ProductForm } from "../../model/use-product-form";

// Часы, в которые продукт можно заказать
export const HoursFields = ({ form }: { form: ProductForm }) => {
  const dictionary = useDictionary(productDictionary);
  const fields = [
    { name: "availableFrom", label: dictionary.from, hint: dictionary.fromHint },
    { name: "availableUntil", label: dictionary.until, hint: dictionary.untilHint },
  ] as const;

  return (
    <FieldRow>
      {fields.map(({ name, label, hint }) => (
        <form.Field key={name} name={name}>
          {(field) => (
            <Field label={label} htmlFor={`product-${name}`} hint={hint}>
              <DateTimeInput
                id={`product-${name}`}
                timeOnly
                value={field.state.value}
                invalid={field.state.meta.errors.length > 0}
                onChange={(value) => field.handleChange(value)}
              />
            </Field>
          )}
        </form.Field>
      ))}
    </FieldRow>
  );
};
