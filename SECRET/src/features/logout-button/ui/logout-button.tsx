"use client";

import { accountDictionary, useLogout } from "@/entities/account";
import { getApiErrorMessage } from "@/shared/api/schemas";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary, useLocale } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import { toast } from "@/shared/ui/overlays/toast";

export const LogoutButton = () => {
  const locale = useLocale();
  const dictionary = useDictionary(accountDictionary);
  const { mutate, isPending } = useLogout();

  const logout = () =>
    mutate(undefined, {
      // Страница загружается заново: в памяти не остаётся ничего из панели
      onSuccess: () => window.location.assign(ROUTES.login()),
      onError: (error) => toast.error(dictionary.notLoggedOut, { text: getApiErrorMessage(error, locale) }),
    });

  return (
    <Button variant="danger" disabled={isPending} onClick={logout}>
      {dictionary.logout}
    </Button>
  );
};
