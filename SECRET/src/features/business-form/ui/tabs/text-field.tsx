import type { HTMLInputTypeAttribute } from "react";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import type { BusinessForm } from "../../model/use-business-form";

type TextFieldProps = {
  form: BusinessForm;
  name: "email" | "mapUrl" | "siteUrl" | "wifiName" | "wifiPassword";
  label: string;
  type?: HTMLInputTypeAttribute;
  placeholder?: string;
  hint?: string;
};

// Необязательная строка с подписью
export const TextField = ({ form, name, label, type, placeholder, hint }: TextFieldProps) => (
  <form.Field name={name}>
    {(field) => (
      <Field label={label} htmlFor={`business-${name}`} hint={hint}>
        <Input
          id={`business-${name}`}
          type={type}
          autoComplete="off"
          textCase="none"
          value={field.state.value}
          placeholder={placeholder}
          invalid={field.state.meta.errors.length > 0}
          onChange={(event) => field.handleChange(event.target.value)}
        />
      </Field>
    )}
  </form.Field>
);
