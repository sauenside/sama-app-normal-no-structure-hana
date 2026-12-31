import { getDictionary, getLocale } from "@/shared/i18n";
import { toLocalePath } from "@/shared/lib/locale-path";
import { getSettings } from "./settings.api";

// Язык, тексты и настройки для серверных компонентов; у браузерных есть useLocale
export const getPageContext = async () => {
  const [locale, dictionary, settings] = await Promise.all([getLocale(), getDictionary(), getSettings()]);

  return {
    ...settings,
    locale,
    dictionary,
    toPath: (path: string) => toLocalePath(path, locale, settings.defaultLocale),
  };
};
