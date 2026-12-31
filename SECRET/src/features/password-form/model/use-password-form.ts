import { useState, type SubmitEvent } from "react";
import { accountDictionary, PASSWORD_MIN_LENGTH, useChangePassword } from "@/entities/account";
import { getApiErrorMessage, parseApiError } from "@/shared/api/schemas";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { toast } from "@/shared/ui/overlays/toast";

// Одно уведомление на форму: новая попытка заменяет прежнее
const TOAST_ID = "password-form";

const EMPTY = { currentPassword: "", newPassword: "" };

export const usePasswordForm = () => {
  const locale = useLocale();
  const common = useDictionary(commonDictionary);
  const dictionary = useDictionary(accountDictionary);
  const changePassword = useChangePassword();
  const [values, setValues] = useState(EMPTY);
  const [isChecked, setIsChecked] = useState(false);

  const isCurrentMissing = !values.currentPassword;
  const isNewShort = values.newPassword.length < PASSWORD_MIN_LENGTH;
  const isRejected = parseApiError(changePassword.error)?.code === "WRONG_PASSWORD";

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsChecked(true);

    if (isCurrentMissing || isNewShort) {
      const { passwordRequired, passwordShort } = dictionary.rules;
      const items = [
        ...(isCurrentMissing ? [`${dictionary.currentPassword}: ${passwordRequired}`] : []),
        ...(isNewShort ? [`${dictionary.newPassword}: ${fillText(passwordShort, { count: PASSWORD_MIN_LENGTH })}`] : []),
      ];
      toast.error(common.checkFields, { id: TOAST_ID, items });
      return;
    }

    changePassword.mutate(values, {
      onSuccess: () => {
        toast.dismiss(TOAST_ID);
        toast.success(dictionary.passwordChanged);
        setValues(EMPTY);
        setIsChecked(false);
      },
      onError: (error) =>
        toast.error(common.notSaved, { id: TOAST_ID, text: getApiErrorMessage(error, locale, dictionary.errors) }),
    });
  };

  return {
    values,
    isSending: changePassword.isPending,
    isCurrentInvalid: isRejected || (isChecked && isCurrentMissing),
    isNewInvalid: isChecked && isNewShort,
    change: (patch: Partial<typeof values>) => {
      // Прошлый отказ сервера относился к прежнему паролю
      changePassword.reset();
      setValues({ ...values, ...patch });
    },
    submit,
  };
};
