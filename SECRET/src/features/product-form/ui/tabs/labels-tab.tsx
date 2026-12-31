import { CardLabelPicker, LabelPicker } from "@/entities/label";
import { productDictionary } from "@/entities/product";
import { useDictionary } from "@/shared/i18n";
import { Field } from "@/shared/ui/form/field";
import { LABELS_MAX } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

// Метки продукта и та из них, что стоит на карточке
export const LabelsTab = ({ form }: { form: ProductForm }) => {
  const dictionary = useDictionary(productDictionary);

  return (
    <>
      <form.Field name="labelIds">
        {(field) => (
          <Field label={dictionary.labels} hint={dictionary.labelsHint}>
            <LabelPicker
              value={field.state.value}
              onChange={(labelIds) => field.handleChange(labelIds)}
              max={LABELS_MAX}
              invalid={field.state.meta.errors.length > 0}
            />
          </Field>
        )}
      </form.Field>
      <form.Subscribe selector={({ values }) => values.labelIds}>
        {(labelIds) =>
          labelIds.length > 0 && (
            <form.Field name="cardLabelId">
              {(field) => (
                <Field label={dictionary.cardLabel} hint={dictionary.cardLabelHint}>
                  <CardLabelPicker
                    value={field.state.value}
                    labelIds={labelIds}
                    onChange={(cardLabelId) => field.handleChange(cardLabelId)}
                  />
                </Field>
              )}
            </form.Field>
          )
        }
      </form.Subscribe>
    </>
  );
};
