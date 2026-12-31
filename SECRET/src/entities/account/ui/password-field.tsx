import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { FieldAction } from "@/shared/ui/form/field-action";

type PasswordFieldProps = {
  id: string;
  label: string;
  hint?: string;
  value: string;
  isInvalid: boolean;
  // Подсказка браузеру: подставить сохранённый пароль или предложить новый
  autoComplete: "current-password" | "new-password";
  onChange: (value: string) => void;
};

// Поле с глазом: пароль можно показать и проверить, поэтому вводить его дважды не нужно
export const PasswordField = ({ id, label, hint, value, isInvalid, autoComplete, onChange }: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <Field label={label} htmlFor={id} hint={hint}>
      <FieldAction
        action={
          <IconButton onClick={() => setIsVisible(!isVisible)}>
            {isVisible ? <EyeOff size={ICON_SIZE.medium} /> : <Eye size={ICON_SIZE.medium} />}
          </IconButton>
        }
      >
        <Input
          id={id}
          type={isVisible ? "text" : "password"}
          autoComplete={autoComplete}
          autoCapitalize="none"
          value={value}
          invalid={isInvalid}
          onChange={(event) => onChange(event.target.value)}
        />
      </FieldAction>
    </Field>
  );
};
