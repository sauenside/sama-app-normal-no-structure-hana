import { useQuery } from "@tanstack/react-query";
import { LOCALES } from "@/shared/config/locale";
import { useLocale } from "@/shared/i18n";
import { settingsApi } from "./settings.api";
import { settingsKeys } from "./settings.keys";

export const useSettings = () =>
  useQuery({
    queryKey: settingsKeys.all,
    queryFn: settingsApi.get,
  });

// Включённые языки в порядке LOCALES; пока настройки грузятся — все, чтобы ничего не пропустить
export const useEnabledLocales = () => {
  const { data } = useSettings();
  return data ? LOCALES.filter((locale) => data.enabledLocales.includes(locale)) : LOCALES;
};

// Язык, на котором сайт открывается; пока настройки грузятся — язык панели
export const useDefaultLocale = () => {
  const locale = useLocale();
  const { data } = useSettings();
  return data?.defaultLocale ?? locale;
};
