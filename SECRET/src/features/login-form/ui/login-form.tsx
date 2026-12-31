"use client";

import { accountDictionary, PasswordField } from "@/entities/account";
import { useDictionary } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { useLoginForm } from "../model/use-login-form";
import "./login-form.css";

type LoginFormProps = {
  // Куда шли до входа
  from?: string;
};

export const LoginForm = ({ from }: LoginFormProps) => {
  const dictionary = useDictionary(accountDictionary);
  const { values, isSending, isNameInvalid, isPasswordInvalid, change, submit } = useLoginForm(from);

  return (
    <form className="login-form" noValidate onSubmit={submit}>
      <Field label={dictionary.name} htmlFor="login-name">
        <Input
          id="login-name"
          autoComplete="username"
          autoCapitalize="none"
          autoFocus
          value={values.name}
          invalid={isNameInvalid}
          onChange={(event) => change({ name: event.target.value })}
        />
      </Field>
      <PasswordField
        id="login-password"
        label={dictionary.password}
        autoComplete="current-password"
        value={values.password}
        isInvalid={isPasswordInvalid}
        onChange={(password) => change({ password })}
      />
      <Button type="submit" variant="primary" disabled={isSending}>
        {dictionary.login}
      </Button>
    </form>
  );
};
