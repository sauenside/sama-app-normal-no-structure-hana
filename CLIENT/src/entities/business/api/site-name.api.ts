import { getDictionary, getLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { getDefaultBusiness } from "./business.api";

// Название филиала в шапке, вкладке браузера и превью ссылок; пока филиала нет — «меню»
export const getSiteName = async () => {
  const [locale, dictionary] = await Promise.all([getLocale(), getDictionary()]);
  const business = await getDefaultBusiness(locale);
  return formatText(business?.name ?? dictionary.menu);
};
