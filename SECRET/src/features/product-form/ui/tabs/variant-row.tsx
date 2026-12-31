import type { ReactNode } from "react";
import { productDictionary } from "@/entities/product";
import { CURRENCY_SIGN } from "@/shared/config/currency";
import { useCurrency, useDictionary } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { Input } from "@/shared/ui/controls/input";
import { VisibilityPicker } from "@/shared/ui/form/visibility-picker";
import type { VariantFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

type VariantRowProps = {
  form: ProductForm;
  variant: VariantFormValues;
  index: number;
  // Чем отличается от соседних, например размер
  title: ReactNode;
  // Цена продукта: она действует, пока своей нет
  productPrice: string;
};

// Одна разновидность: наличие, артикул и цена
export const VariantRow = ({ form, variant, index, title, productPrice }: VariantRowProps) => {
  const dictionary = useDictionary(productDictionary);
  const currency = useCurrency();

  return (
    <div className="grouped-list-row">
      <div className="grouped-list-title">{title}</div>
      <VisibilityPicker
        value={variant}
        labels={dictionary.variantStatuses}
        onChange={(flags) => form.setFieldValue(`variants[${index}]`, (current) => ({ ...current, ...flags }))}
      />
      <form.Field name={`variants[${index}].sku`}>
        {(field) => (
          <Input
            value={field.state.value}
            placeholder={dictionary.sku}
            spellCheck={false}
            autoComplete="off"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value)}
          />
        )}
      </form.Field>
      <form.Field name={`variants[${index}].price`}>
        {(field) => (
          <Input
            inputMode="numeric"
            value={field.state.value}
            placeholder={productPrice || fillText(dictionary.priceLabel, { sign: CURRENCY_SIGN[currency] })}
            autoComplete="off"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
          />
        )}
      </form.Field>
    </div>
  );
};
