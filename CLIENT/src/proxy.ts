import { NextResponse, type NextRequest } from "next/server";
import { getSettings, type Settings } from "@/entities/settings";
import { FALLBACK_LOCALE, LOCALES } from "@/shared/config/locale";
import { splitLocalePath } from "@/shared/lib/locale-path";

// Пока API ни разу не ответил: страница откроется и сама покажет ошибку
const FALLBACK_SETTINGS: Pick<Settings, "enabledLocales" | "defaultLocale"> = {
  enabledLocales: [...LOCALES],
  defaultLocale: FALLBACK_LOCALE,
};

// Адрес → язык страницы. «/latte» показывает app/[locale] на языке по умолчанию, адрес в браузере не меняется.
// Язык по умолчанию и выключенный язык в адресе не нужны: ведём на адрес без них
export const proxy = async ({ nextUrl }: NextRequest) => {
  const { enabledLocales, defaultLocale } = await getSettings().catch(() => FALLBACK_SETTINGS);
  const { locale, path } = splitLocalePath(nextUrl.pathname);
  const target = nextUrl.clone();

  if (!locale) {
    target.pathname = `/${defaultLocale}${path}`;
    return NextResponse.rewrite(target);
  }

  if (locale === defaultLocale || !enabledLocales.includes(locale)) {
    target.pathname = path;
    return NextResponse.redirect(target);
  }

  return NextResponse.next();
};

export const config = {
  // Кроме файлов Next, всего, у чего есть расширение, и адреса, который зовёт API
  matcher: ["/((?!_next/|refresh$|.*\\.).*)"],
};
