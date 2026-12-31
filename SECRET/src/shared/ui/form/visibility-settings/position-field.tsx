import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import type { AnyForm } from "@/shared/lib/form";
import { Input } from "../../controls/input";
import { Field } from "../field";

type PositionFieldProps = {
  // Форма с полем position
  form: AnyForm;
  idPrefix: string;
};

// Место записи в списке, с 1
export const PositionField = ({ form, idPrefix }: PositionFieldProps) => {
  const common = useDictionary(commonDictionary);

  return (
    <form.Field name="position">
      {(field) => (
        <Field label={common.fields.position} htmlFor={`${idPrefix}-position`} inline>
          <Input
            id={`${idPrefix}-position`}
            type="number"
            min={1}
            compact
            value={field.state.value}
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.valueAsNumber)}
          />
        </Field>
      )}
    </form.Field>
  );
};
