import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import type { AnyForm } from "@/shared/lib/form";
import { Input } from "../../controls/input";
import { Field } from "../field";

type NoteFieldProps = {
  // Форма с полем note
  form: AnyForm;
  idPrefix: string;
  placeholder: string;
  hint: string;
};

// Заметка для себя: видна только в панели, отличает одинаковые названия
export const NoteField = ({ form, idPrefix, placeholder, hint }: NoteFieldProps) => {
  const common = useDictionary(commonDictionary);

  return (
    <form.Field name="note">
      {(field) => (
        <Field label={common.ownNote} htmlFor={`${idPrefix}-note`} hint={hint}>
          <Input
            id={`${idPrefix}-note`}
            value={field.state.value}
            placeholder={placeholder}
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => field.handleChange(event.target.value)}
          />
        </Field>
      )}
    </form.Field>
  );
};
