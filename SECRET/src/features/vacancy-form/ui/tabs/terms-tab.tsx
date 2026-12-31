import { useStore } from "@tanstack/react-form";
import {
  EMPLOYMENT_TYPES,
  SALARY_PERIODS,
  vacancyDictionary,
} from "@/entities/vacancy";
import { CURRENCY_SIGN } from "@/shared/config/currency";
import { useCurrency, useDictionary } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { FieldRow } from "@/shared/ui/form/field-row";
import { Hint } from "@/shared/ui/primitives/hint";
import type { VacancyForm } from "../../model/use-vacancy-form";

// Занятость и зарплата
export const TermsTab = ({ form }: { form: VacancyForm }) => {
  const dictionary = useDictionary(vacancyDictionary);
  const sign = CURRENCY_SIGN[useCurrency()];
  const employmentOptions = EMPLOYMENT_TYPES.map((value) => ({ value, label: dictionary.employmentTypes[value] }));
  const periodOptions = SALARY_PERIODS.map((value) => ({ value, label: dictionary.salaryPeriods[value] }));
  const salaryFields = [
    { name: "salaryFrom", label: fillText(dictionary.salaryFromLabel, { sign }), placeholder: dictionary.salaryFromPlaceholder },
    { name: "salaryTo", label: fillText(dictionary.salaryToLabel, { sign }), placeholder: dictionary.salaryToPlaceholder },
  ] as const;
  const hasSalary = useStore(form.store, ({ values }) => values.salaryFrom !== "" || values.salaryTo !== "");

  return (
    <>
      <form.Field name="employmentType">
        {(field) => (
          <Field label={dictionary.employmentType}>
            <Segmented
              options={employmentOptions}
              value={field.state.value}
              onChange={(value) => field.handleChange(value)}
            />
          </Field>
        )}
      </form.Field>

      <FieldRow>
        {salaryFields.map(({ name, label, placeholder }) => (
          <form.Field key={name} name={name}>
            {(field) => (
              <Field label={label} htmlFor={`vacancy-${name}`}>
                <Input
                  id={`vacancy-${name}`}
                  inputMode="numeric"
                  value={field.state.value}
                  placeholder={placeholder}
                  invalid={field.state.meta.errors.length > 0}
                  onChange={(event) => field.handleChange(event.target.value.replace(/\D/g, ""))}
                />
              </Field>
            )}
          </form.Field>
        ))}
      </FieldRow>

      {hasSalary ? (
        <form.Field name="salaryPeriod">
          {(field) => (
            <Field label={dictionary.salaryPeriod}>
              <Segmented
                options={periodOptions}
                value={field.state.value}
                onChange={(value) => field.handleChange(value)}
              />
            </Field>
          )}
        </form.Field>
      ) : (
        <Hint>{dictionary.salaryHint}</Hint>
      )}
    </>
  );
};
