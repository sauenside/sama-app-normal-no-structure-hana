"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import { LOCALES, type Locale } from "@/shared/config/locale";
import { OWN_LOCALE_COOKIE } from "./own-locale.config";

const YEAR_SECONDS = 60 * 60 * 24 * 365;

const ownLocaleSchema = z.enum(LOCALES).nullable();

// Свой язык панели, null — снова как на сайте. Страница после этого сама приходит на новом языке
export const setOwnLocale = async (value: Locale | null) => {
  const locale = ownLocaleSchema.parse(value);
  const store = await cookies();

  if (locale) {
    store.set(OWN_LOCALE_COOKIE, locale, { maxAge: YEAR_SECONDS, httpOnly: true, sameSite: "lax" });
  } else {
    store.delete(OWN_LOCALE_COOKIE);
  }
};
