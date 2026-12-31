"use client";

import type { ReactNode } from "react";
import { accountDictionary, PASSWORD_MIN_LENGTH, PasswordField } from "@/entities/account";
import { useDictionary } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { Button } from "@/shared/ui/controls/button";
import { FormActions } from "@/shared/ui/form/form-actions";
import { usePasswordForm } from "../model/use-password-form";
import "./password-form.css";

type PasswordFormProps = {
  // Кнопка в одной линии со «сменить пароль»
  action: ReactNode;
};

export const PasswordForm = ({ action }: PasswordFormProps) => {
  const dictionary = useDictionary(accountDictionary);
  const { values, isSending, isCurrentInvalid, isNewInvalid, change, submit } = usePasswordForm();

  return (
    <form className="password-form" noValidate onSubmit={submit}>
      <PasswordField
        id="current-password"
        label={dictionary.currentPassword}
        autoComplete="current-password"
        value={values.currentPassword}
        isInvalid={isCurrentInvalid}
        onChange={(currentPassword) => change({ currentPassword })}
      />
      <PasswordField
        id="new-password"
        label={dictionary.newPassword}
        hint={fillText(dictionary.newPasswordHint, { count: PASSWORD_MIN_LENGTH })}
        autoComplete="new-password"
        value={values.newPassword}
        isInvalid={isNewInvalid}
        onChange={(newPassword) => change({ newPassword })}
      />
      <FormActions>
        <Button type="submit" variant="primary" disabled={isSending}>
          {dictionary.changePassword}
        </Button>
        {action}
      </FormActions>
    </form>
  );
};
