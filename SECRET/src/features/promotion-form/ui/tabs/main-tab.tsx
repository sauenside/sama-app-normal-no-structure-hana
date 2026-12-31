import { promotionDictionary } from "@/entities/promotion";
import { useDefaultLocale } from "@/entities/settings";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import type { PromotionForm } from "../../model/use-promotion-form";

type MainTabProps = {
  form: PromotionForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
};

// Название и описание на трёх языках, адрес на сайте
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales }: MainTabProps) => {
  const defaultLocale = useDefaultLocale();
  const dictionary = useDictionary(promotionDictionary);

  return (
    <>
      <LocalizedFields
        form={form}
        idPrefix="promotion"
        locale={locale}
        onLocaleChange={onLocaleChange}
        enabledLocales={enabledLocales}
        namePlaceholder={promotionDictionary[locale].namePlaceholder}
        descriptionPlaceholder={dictionary.descriptionPlaceholder}
        onNameChange={followName(form, "name", defaultLocale)}
      />
      <SlugField
        form={form}
        idPrefix="promotion"
        placeholder="kofe-dnya"
        hint={dictionary.slugHint}
      />
    </>
  );
};
