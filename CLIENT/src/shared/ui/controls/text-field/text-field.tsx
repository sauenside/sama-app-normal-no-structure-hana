import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import { Hint } from "@/shared/ui/primitives/hint";
import "./text-field.css";

type TextFieldProps = {
  id: string;
  title: string;
  hint?: string;
  value: string;
  maxLength: number;
  // Обязательное, а его не заполнили
  isMissing?: boolean;
  // Длинный текст в несколько строк
  isMultiline?: boolean;
  onChange: (value: string) => void;
};

export const TextField = ({ id, title, hint, isMissing, isMultiline, onChange, ...field }: TextFieldProps) => {
  const Field = isMultiline ? "textarea" : "input";

  return (
    <label className={clsx("text-field", isMissing && "is-missing")} htmlFor={id}>
      <div className="text-field-title">{formatText(title)}</div>
      {hint && <Hint>{hint}</Hint>}
      <Field
        id={id}
        rows={isMultiline ? 5 : undefined}
        {...field}
        onChange={(event: { target: { value: string } }) => onChange(event.target.value)}
      />
    </label>
  );
};
