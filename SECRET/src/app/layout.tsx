import "@/shared/styles";

import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { PROJECT_NAME } from "@/shared/config/project";
import { LocaleProvider } from "@/shared/i18n";
import { getLocale, getOwnLocale, getSiteSettings } from "@/shared/i18n/server";
import { QueryProvider } from "@/shared/providers";
import { LeaveGuardHost } from "@/shared/ui/form/leave-guard";
import { Toaster } from "@/shared/ui/overlays/toast";
import { Layout } from "@/layouts/layout";

// Шрифт отдаётся с нашего сервера; cyrillic-ext — казахские буквы
const inter = Inter({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-inter",
});

// Название вкладки у страницы без своего названия; у остальных — createPageMetadata
export const metadata: Metadata = {
  title: PROJECT_NAME,
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const [locale, ownLocale, { currency }] = await Promise.all([getLocale(), getOwnLocale(), getSiteSettings()]);

  return (
    <html lang={locale} translate="no" className={inter.variable}>
      <body>
        <LocaleProvider locale={locale} ownLocale={ownLocale} currency={currency}>
          <QueryProvider>
            <Layout children={children} />
          </QueryProvider>
          <Toaster />
          <LeaveGuardHost />
        </LocaleProvider>
      </body>
    </html>
  );
};

export default RootLayout;
