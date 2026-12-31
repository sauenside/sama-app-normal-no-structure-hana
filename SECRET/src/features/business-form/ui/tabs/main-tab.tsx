import { businessDictionary } from "@/entities/business";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import type { BusinessForm } from "../../model/use-business-form";

type MainTabProps = {
  form: BusinessForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
};

// Название и описание на трёх языках
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales }: MainTabProps) => {
  const dictionary = useDictionary(businessDictionary);

  return (
    <LocalizedFields
      form={form}
      idPrefix="business"
      locale={locale}
      onLocaleChange={onLocaleChange}
      enabledLocales={enabledLocales}
      namePlaceholder={businessDictionary[locale].namePlaceholder}
      descriptionPlaceholder={dictionary.descriptionPlaceholder}
    />
  );
};
