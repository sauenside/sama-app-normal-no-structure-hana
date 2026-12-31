import { WAIT_UNITS, productDictionary } from "@/entities/product";
import { useDictionary } from "@/shared/i18n";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import type { ProductForm } from "../../model/use-product-form";

// Сколько ждать после заказа: кофе 5 минут, торт 2 дня
export const WaitFields = ({ form }: { form: ProductForm }) => {
  const dictionary = useDictionary(productDictionary);
  const unitOptions = WAIT_UNITS.map((value) => ({ value, label: dictionary.waitUnits[value] }));

  return (
    <FieldRow>
      <form.Field name="wait">
        {(field) => (
          <Field label={dictionary.wait} htmlFor="product-wait" hint={dictionary.waitHint}>
            <Input
              id="product-wait"
              inputMode="numeric"
              value={field.state.value}
              placeholder={dictionary.waitPlaceholder}
              autoComplete="off"
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
            />
          </Field>
        )}
      </form.Field>

      <form.Field name="waitUnit">
        {(field) => (
          <Field label={dictionary.waitUnit}>
            <Segmented options={unitOptions} value={field.state.value} onChange={(value) => field.handleChange(value)} />
          </Field>
        )}
      </form.Field>
    </FieldRow>
  );
};
