"use client";

import type { MouseEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { formatText } from "@/shared/lib/formatters";
import { splitLocalePath } from "@/shared/lib/locale-path";
import { useLocale } from "@/shared/providers";
import { PageLink } from "@/shared/ui/primitives/page-link";
import "./back-button.css";

const getEntryLocale = (url?: string | null) => url && splitLocalePath(new URL(url).pathname).locale;

// Пришли с другой страницы сайта на этом же языке. Старые браузеры историю не показывают, для них ответ — нет
const hasPreviousPage = () => {
  const { navigation } = window as Partial<Pick<Window, "navigation">>;
  if (!navigation?.currentEntry) return false;

  const { index, url } = navigation.currentEntry;
  const previous = navigation.entries()[index - 1];
  return previous !== undefined && getEntryLocale(previous.url) === getEntryLocale(url);
};

// Раздел, в котором лежит страница: «/posts/news» → «/posts». У самих разделов и продуктов это меню
const toParentPath = (path: string) => {
  const section = `/${path.split("/")[1]}`;
  return path !== section && Object.values(ROUTES).some((route) => route === section) ? section : ROUTES.menu;
};

// Возврат туда, откуда пришли, на то же место страницы. По ссылке или QR-коду прошлой страницы нет,
// тогда открывается раздел
export const BackButton = () => {
  const router = useRouter();
  const { dictionary, toPath } = useLocale();
  const { path } = splitLocalePath(usePathname());

  const openPrevious = (event: MouseEvent) => {
    if (!hasPreviousPage()) return;
    event.preventDefault();
    router.back();
  };

  return (
    <PageLink href={toPath(toParentPath(path))} className="back-button" onClick={openPrevious}>
      <ArrowLeft size={ICON_SIZE.medium} />
      {formatText(dictionary.back)}
    </PageLink>
  );
};
