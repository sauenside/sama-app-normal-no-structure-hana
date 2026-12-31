import { categoryDictionary } from "@/entities/category";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import type { CategoryForm } from "../../model/use-category-form";

type MainTabProps = {
  form: CategoryForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
};

// Название и описание на трёх языках
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales }: MainTabProps) => {
  const dictionary = useDictionary(categoryDictionary);

  return (
    <>
      <LocalizedFields
        form={form}
        idPrefix="category"
        locale={locale}
        onLocaleChange={onLocaleChange}
        enabledLocales={enabledLocales}
        namePlaceholder={categoryDictionary[locale].namePlaceholder}
        descriptionPlaceholder={dictionary.descriptionPlaceholder}
      />
    </>
  );
};
