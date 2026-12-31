"use client";

import { SearchX } from "lucide-react";
import { useRouter } from "next/navigation";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import { StatusPage } from "@/shared/ui/templates/status-page";
import { useHeaderTitle } from "@/widgets/header";

// Адреса нет: меню слева остаётся, отсюда можно вернуться к категориям
export const NotFoundRoute = () => {
  const common = useDictionary(commonDictionary);
  const router = useRouter();
  useHeaderTitle(common.pages.notFound);

  return (
    <StatusPage
      icon={<SearchX size={ICON_SIZE.extraLarge} />}
      text={common.notFoundPage.text}
      action={<Button onClick={() => router.push(ROUTES.categories)}>{common.notFoundPage.action}</Button>}
    />
  );
};
