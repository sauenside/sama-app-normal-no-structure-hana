import { useDefaultLocale } from "@/entities/settings";
import { vacancyDictionary } from "@/entities/vacancy";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import type { VacancyForm } from "../../model/use-vacancy-form";

type MainTabProps = {
  form: VacancyForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
};

// Название и описание на трёх языках, адрес на сайте
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales }: MainTabProps) => {
  const defaultLocale = useDefaultLocale();
  const dictionary = useDictionary(vacancyDictionary);
  const common = useDictionary(commonDictionary);

  return (
    <>
      <LocalizedFields
        form={form}
        descriptionField={{ key: "description", label: common.fields.description, rows: 12 }}
        idPrefix="vacancy"
        locale={locale}
        onLocaleChange={onLocaleChange}
        enabledLocales={enabledLocales}
        namePlaceholder={vacancyDictionary[locale].namePlaceholder}
        descriptionPlaceholder={dictionary.descriptionPlaceholder}
        onNameChange={followName(form, "name", defaultLocale)}
      />
      <SlugField
        form={form}
        idPrefix="vacancy"
        placeholder="barista"
        hint={dictionary.slugHint}
      />
    </>
  );
};
