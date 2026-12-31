import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { accountDictionary, useLogin } from "@/entities/account";
import { getApiErrorMessage } from "@/shared/api/schemas";
import { commonDictionary } from "@/shared/config/dictionary";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary, useLocale } from "@/shared/i18n";
import { toast } from "@/shared/ui/overlays/toast";

// Одно уведомление на форму: новая попытка заменяет прежнее
const TOAST_ID = "login-form";

// Только адрес внутри панели: «//сайт» увёл бы на чужую страницу
const toPanelPath = (path?: string) => (path && /^\/(?![/\\])/.test(path) ? path : ROUTES.menu);

export const useLoginForm = (from?: string) => {
  const locale = useLocale();
  const common = useDictionary(commonDictionary);
  const dictionary = useDictionary(accountDictionary);
  const router = useRouter();
  const login = useLogin();
  const [values, setValues] = useState({ name: "", password: "" });
  const [isChecked, setIsChecked] = useState(false);

  const isNameMissing = !values.name.trim();
  const isPasswordMissing = !values.password;

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsChecked(true);

    if (isNameMissing || isPasswordMissing) {
      const items = [
        ...(isNameMissing ? [dictionary.rules.nameRequired] : []),
        ...(isPasswordMissing ? [dictionary.rules.passwordRequired] : []),
      ];
      toast.error(common.checkFields, { id: TOAST_ID, items });
      return;
    }

    login.mutate(values, {
      onSuccess: () => {
        toast.dismiss(TOAST_ID);
        router.replace(toPanelPath(from));
      },
      onError: (error) =>
        toast.error(dictionary.notLoggedIn, {
          id: TOAST_ID,
          text: getApiErrorMessage(error, locale, dictionary.errors),
        }),
    });
  };

  return {
    values,
    // После успешного входа тоже: страница уже открывается
    isSending: login.isPending || login.isSuccess,
    isNameInvalid: isChecked && isNameMissing,
    isPasswordInvalid: isChecked && isPasswordMissing,
    change: (patch: Partial<typeof values>) => setValues({ ...values, ...patch }),
    submit,
  };
};
