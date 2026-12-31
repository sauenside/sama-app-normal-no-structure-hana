"use client";

import { createContext, use, type ReactNode } from "react";
import type { Currency } from "@/shared/config/currency";
import type { Dictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { toLocalePath } from "@/shared/lib/locale-path";

type LocaleContextValue = {
  locale: Locale;
  defaultLocale: Locale;
  dictionary: Dictionary;
  currency: Currency;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleProviderProps = LocaleContextValue & { children: ReactNode };

export const LocaleProvider = ({ children, ...value }: LocaleProviderProps) => (
  <LocaleContext value={value}>{children}</LocaleContext>
);

// Язык, тексты и валюта для компонентов, которые работают в браузере; у серверных есть shared/i18n
export const useLocale = () => {
  const value = use(LocaleContext);
  if (!value) throw new Error("useLocale is used outside LocaleProvider");

  return { ...value, toPath: (path: string) => toLocalePath(path, value.locale, value.defaultLocale) };
};
