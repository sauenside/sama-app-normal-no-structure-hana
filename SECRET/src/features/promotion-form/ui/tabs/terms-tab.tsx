import { DISCOUNT_TYPES, promotionDictionary } from "@/entities/promotion";
import { CURRENCY_SIGN } from "@/shared/config/currency";
import { useCurrency, useDictionary } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { DateTimeInput } from "@/shared/ui/controls/date-time-input";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import type { PromotionForm } from "../../model/use-promotion-form";

// Какая скидка и когда действует
export const TermsTab = ({ form }: { form: PromotionForm }) => {
  const dictionary = useDictionary(promotionDictionary);
  const currency = useCurrency();
  const discountOptions = DISCOUNT_TYPES.map((value) => ({ value, label: dictionary.discountTypes[value] }));
  const periodFields = [
    { name: "startsAt", label: dictionary.startsAt, hint: dictionary.startsAtHint },
    { name: "endsAt", label: dictionary.endsAt, hint: dictionary.endsAtHint },
  ] as const;

  return (
    <>
      <form.Field name="discountType">
        {(type) => (
          <>
            <Field label={dictionary.discount}>
              <Segmented
                options={discountOptions}
                value={type.state.value}
                onChange={(value) => type.handleChange(value)}
              />
            </Field>

            {type.state.value !== "NONE" && (
              <form.Field name="discountValue">
                {(field) => (
                  <Field
                    label={
                      type.state.value === "PERCENT"
                        ? dictionary.percentLabel
                        : fillText(dictionary.amountLabel, { sign: CURRENCY_SIGN[currency] })
                    }
                    htmlFor="promotion-discount"
                  >
                    <Input
                      id="promotion-discount"
                      inputMode="numeric"
                      value={field.state.value}
                      placeholder={type.state.value === "PERCENT" ? dictionary.percentPlaceholder : dictionary.amountPlaceholder}
                      invalid={field.state.meta.errors.length > 0}
                      onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
                    />
                  </Field>
                )}
              </form.Field>
            )}
          </>
        )}
      </form.Field>

      <FieldRow>
        {periodFields.map(({ name, label, hint }) => (
          <form.Field key={name} name={name}>
            {(field) => (
              <Field label={label} htmlFor={`promotion-${name}`} hint={hint}>
                <DateTimeInput
                  id={`promotion-${name}`}
                  value={field.state.value}
                  invalid={field.state.meta.errors.length > 0}
                  onChange={(value) => field.handleChange(value)}
                />
              </Field>
            )}
          </form.Field>
        ))}
      </FieldRow>
    </>
  );
};
