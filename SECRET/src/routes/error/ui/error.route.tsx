"use client";

import { TriangleAlert } from "lucide-react";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import { StatusPage } from "@/shared/ui/templates/status-page";
import { useHeaderTitle } from "@/widgets/header";

type ErrorRouteProps = {
  retry: () => void;
};

export const ErrorRoute = ({ retry }: ErrorRouteProps) => {
  const common = useDictionary(commonDictionary);

  useHeaderTitle(common.errorPage.title);

  return (
    <StatusPage
      icon={<TriangleAlert size={ICON_SIZE.extraLarge} />}
      text={common.errorPage.text}
      action={<Button onClick={retry}>{common.errorPage.retry}</Button>}
    />
  );
};