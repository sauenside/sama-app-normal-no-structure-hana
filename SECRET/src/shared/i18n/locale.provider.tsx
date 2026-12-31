"use client";

import { createContext, use, type ReactNode } from "react";
import type { Currency } from "@/shared/config/currency";
import type { Locale } from "@/shared/config/locale";

type LocaleContextValue = {
  locale: Locale;
  // Язык, выбранный для панели в этом браузере; null — как на сайте
  ownLocale: Locale | null;
  // Валюта цен из настроек сайта
  currency: Currency;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleProviderProps = LocaleContextValue & {
  children: ReactNode;
};

export const LocaleProvider = ({ children, ...value }: LocaleProviderProps) => (
  <LocaleContext value={value}>{children}</LocaleContext>
);

const useLocaleContext = () => {
  const context = use(LocaleContext);
  if (!context) throw new Error("useLocale is used outside LocaleProvider");
  return context;
};

// Язык панели: свой, если его выбрали, иначе язык сайта по умолчанию
export const useLocale = () => useLocaleContext().locale;

export const useOwnLocale = () => useLocaleContext().ownLocale;

export const useCurrency = () => useLocaleContext().currency;
