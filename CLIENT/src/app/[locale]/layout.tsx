import "@/shared/styles";

import type { Metadata } from "next";
import { getDefaultBusiness } from "@/entities/business";
import { getSiteName } from "@/entities/business/server";
import { getPageContext } from "@/entities/settings/server";
import { Layout } from "@/layouts/layout";
import { getLocale } from "@/shared/i18n";
import { LocaleProvider } from "@/shared/providers";
import { FONT_CLASS } from "../fonts";

// Название вкладки: у главной название филиала, у остальных «страница, название филиала». Иконка вкладки — логотип
export const generateMetadata = async (): Promise<Metadata> => {
  const [business, siteName] = await Promise.all([getDefaultBusiness(await getLocale()), getSiteName()]);

  const logo = business?.logo?.urls.thumb;

  return {
    title: { default: siteName, template: `%s, ${siteName}` },
    ...(logo && { icons: { icon: logo, apple: logo } }),
  };
};

const RootLayout = async ({ children }: LayoutProps<"/[locale]">) => {
  const { locale, dictionary, defaultLocale, currency } = await getPageContext();

  return (
    <html lang={locale} translate="no" className={FONT_CLASS}>
      <body>
        <LocaleProvider locale={locale} defaultLocale={defaultLocale} dictionary={dictionary} currency={currency}>
          <Layout children={children} />
        </LocaleProvider>
      </body>
    </html>
  );
};

export default RootLayout;
