import type { Metadata } from "next";
import { getDefaultBusiness, getSiteOrigin } from "@/entities/business";
import { getSiteName } from "@/entities/business/server";
import { getPageContext } from "@/entities/settings/server";
import type { Picture } from "@/shared/api/schemas";
import { LOCALE_TAG } from "@/shared/config/locale";
import { formatSummary, formatText } from "@/shared/lib/formatters";
import { toLocaleUrls } from "@/shared/lib/locale-path";

type PageInfo = {
  // Главный адрес страницы без языка: продукт открывается и по id, но для поиска адрес один, по slug
  path: string;
  // Без названия — главная, у неё название филиала
  title?: string;
  // Без описания и фото берём их у филиала
  description?: string | null;
  picture?: Picture | null;
  // false — в поиске не нужна, но превью ссылки остаётся
  isIndexed?: boolean;
};

// Что видят Google и превью ссылки в WhatsApp, Instagram и Telegram
export const getPageMetadata = async ({
  path,
  title,
  description,
  picture,
  isIndexed = true,
}: PageInfo): Promise<Metadata> => {
  const { locale, enabledLocales, defaultLocale } = await getPageContext();
  const [business, siteName] = await Promise.all([getDefaultBusiness(locale), getSiteName()]);

  const origin = getSiteOrigin(business);
  const urls = origin ? toLocaleUrls(path, origin, enabledLocales, defaultLocale) : undefined;
  const heading = title && formatText(title);
  const summary = formatSummary(description ?? business?.description ?? "") || undefined;
  const image = picture ?? business?.cover ?? business?.logo;

  return {
    ...(heading && { title: heading }),
    description: summary,
    ...(isIndexed ? { alternates: { canonical: urls?.[locale], languages: urls } } : { robots: { index: false } }),
    openGraph: {
      type: "website",
      siteName,
      title: heading ?? siteName,
      description: summary,
      url: urls?.[locale],
      locale: LOCALE_TAG[locale].replace("-", "_"),
      images: image ? [{ url: image.urls.full, alt: heading ?? siteName }] : [],
    },
  };
};
