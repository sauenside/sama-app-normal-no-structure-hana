import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import type { AnyForm } from "@/shared/lib/form";
import { Input } from "../../controls/input";
import { Field } from "../field";

type SlugFieldProps = {
  // Форма с полями slug и slugAuto
  form: AnyForm;
  idPrefix: string;
  placeholder: string;
  hint: string;
};

// Адрес страницы записи на сайте: собирается из названия (followName), можно поменять вручную
export const SlugField = ({ form, idPrefix, placeholder, hint }: SlugFieldProps) => {
  const common = useDictionary(commonDictionary);

  return (
    <form.Field name="slug">
      {(field) => (
        <Field label={common.fields.slug} htmlFor={`${idPrefix}-slug`} hint={hint}>
          <Input
            id={`${idPrefix}-slug`}
            value={field.state.value}
            placeholder={placeholder}
            textCase="none"
            spellCheck={false}
            autoComplete="off"
            invalid={field.state.meta.errors.length > 0}
            onChange={(event) => {
              field.handleChange(event.target.value.toLowerCase());
              // Очистил поле — адрес снова собирается из названия
              form.setFieldValue("slugAuto", event.target.value.trim() === "");
            }}
          />
        </Field>
      )}
    </form.Field>
  );
};
