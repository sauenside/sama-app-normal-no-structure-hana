import { useStore } from "@tanstack/react-form";
import type { AttributeOption } from "@/entities/attribute";
import { productDictionary, productUnitSchema } from "@/entities/product";
import { CURRENCY_SIGN } from "@/shared/config/currency";
import { useCurrency, useDictionary, useLocale } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import { Dropdown, MenuItem } from "@/shared/ui/overlays/dropdown";
import { Hint } from "@/shared/ui/primitives/hint";
import { bundleSavingsLabel } from "../../model/bundle";
import type { ProductForm } from "../../model/use-product-form";
import { VariantList } from "./variant-list";

type PriceTabProps = {
  form: ProductForm;
  // Атрибуты выбранной категории
  attributes: AttributeOption[];
};

// Сколько стоит и за что эта цена, ниже разновидности со своими ценами. У набора — насколько он выгоднее
export const PriceTab = ({ form, attributes }: PriceTabProps) => {
  const locale = useLocale();
  const currency = useCurrency();
  const dictionary = useDictionary(productDictionary);
  const { type, price, bundleGroups } = useStore(form.store, (state) => state.values);
  const savings = bundleSavingsLabel({ price, bundleGroups }, locale, currency);

  const priceField = (
    <form.Field name="price">
      {(field) => (
        <Field label={fillText(dictionary.priceLabel, { sign: CURRENCY_SIGN[currency] })} htmlFor="product-price" hint={dictionary.priceHint}>
          <Input
            id="product-price"
            inputMode="numeric"
            value={field.state.value}
            placeholder={dictionary.pricePlaceholder}
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
          />
        </Field>
      )}
    </form.Field>
  );

  if (type === "BUNDLE") {
    return (
      <>
        {priceField}
        {savings && <Hint>{savings}</Hint>}
      </>
    );
  }

  return (
    <>
      <FieldRow>
        {priceField}

        <form.Field name="unit">
          {(field) => (
            <Field label={dictionary.unit} hint={dictionary.unitHint}>
              <Dropdown label={dictionary.units[field.state.value]} variant="block">
                {(close) =>
                  productUnitSchema.options.map((unit) => (
                    <MenuItem
                      key={unit}
                      checked={unit === field.state.value}
                      onClick={() => {
                        field.handleChange(unit);
                        close();
                      }}
                    >
                      {dictionary.units[unit]}
                    </MenuItem>
                  ))
                }
              </Dropdown>
            </Field>
          )}
        </form.Field>
      </FieldRow>
      <VariantList form={form} attributes={attributes} />
    </>
  );
};
