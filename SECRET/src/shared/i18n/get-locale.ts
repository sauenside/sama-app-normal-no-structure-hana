import { cookies } from "next/headers";
import { LOCALES, type Locale } from "@/shared/config/locale";
import { getSiteSettings } from "./get-site-settings";
import { OWN_LOCALE_COOKIE } from "./own-locale.config";

// Язык, который выбрали для панели в этом браузере; null — не выбирали
export const getOwnLocale = async (): Promise<Locale | null> => {
  const value = (await cookies()).get(OWN_LOCALE_COOKIE)?.value;
  return LOCALES.find((locale) => locale === value) ?? null;
};

// Язык панели для серверных компонентов, у браузерных есть useLocale
export const getLocale = async (): Promise<Locale> =>
  (await getOwnLocale()) ?? (await getSiteSettings()).defaultLocale;
