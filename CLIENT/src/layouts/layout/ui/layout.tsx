import type { ReactNode } from "react";
import { getDefaultBusiness } from "@/entities/business";
import { getSiteName } from "@/entities/business/server";
import { getPageContext } from "@/entities/settings/server";
import { getLocale } from "@/shared/i18n";
import { LayoutShell } from "./layout-shell";

export const Layout = async ({ children }: { children: ReactNode }) => {
  const [
    business,
    siteName,
    { enabledLocales, showPromotions, showPosts, showVacancies, nameAnimation },
  ] = await Promise.all([
    getDefaultBusiness(await getLocale()),
    getSiteName(),
    getPageContext(),
  ]);

  return (
    <LayoutShell
      siteName={siteName}
      logoUrl={business?.logo?.urls.thumb}
      nameAnimation={nameAnimation}
      locales={enabledLocales}
      sections={{ promotions: showPromotions, posts: showPosts, vacancies: showVacancies }}
    >
      {children}
    </LayoutShell>
  );
};
