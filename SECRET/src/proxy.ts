import { NextResponse, type NextRequest } from "next/server";
import { ROUTES } from "@/shared/config/routes";
import { SESSION_COOKIE } from "@/shared/config/session";

// Без входа любая страница ведёт на вход, а после него обратно. Сам вход проверяет API при каждом запросе
export const proxy = ({ nextUrl, cookies }: NextRequest) => {
  const { pathname, search } = nextUrl;
  const hasSession = cookies.has(SESSION_COOKIE);
  const isLogin = pathname === ROUTES.login();

  if (hasSession === isLogin) {
    const target = isLogin ? ROUTES.menu : ROUTES.login(pathname === ROUTES.menu ? null : `${pathname}${search}`);
    return NextResponse.redirect(new URL(target, nextUrl));
  }

  return NextResponse.next();
};

export const config = {
  // Всё, кроме запросов к API, служебных адресов Next и файлов: в них есть точка
  matcher: ["/((?!api/|_next/|.*\\.).*)"],
};
