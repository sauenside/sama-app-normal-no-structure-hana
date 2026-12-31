import { isLocale, type Locale } from "@/shared/config/locale";

// «/en/products/latte» → en и «/products/latte»; без языка в начале адреса locale — null
export const splitLocalePath = (pathname: string): { locale: Locale | null; path: string } => {
  const [, first = "", ...rest] = pathname.split("/");
  return isLocale(first) ? { locale: first, path: `/${rest.join("/")}` } : { locale: null, path: pathname };
};

// Язык по умолчанию в адрес не пишется: «/products/latte», остальные — «/en/products/latte»
export const toLocalePath = (path: string, locale: Locale, defaultLocale: Locale) => {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
};

// Полные адреса страницы на всех языках для поисковиков; x-default — для тех, чьего языка на сайте нет
export const toLocaleUrls = (
  path: string,
  origin: string,
  enabledLocales: Locale[],
  defaultLocale: Locale,
): Record<string, string> =>
  Object.fromEntries([
    ...enabledLocales.map((locale) => [locale, origin + toLocalePath(path, locale, defaultLocale)]),
    ["x-default", origin + path],
  ]);
