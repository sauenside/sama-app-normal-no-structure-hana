import { labelDictionary } from "@/entities/label";
import type { Locale } from "@/shared/config/locale";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import type { LabelForm } from "../../model/use-label-form";

type MainTabProps = {
  form: LabelForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
};

// Название на трёх языках
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales }: MainTabProps) => (
  <LocalizedFields
    form={form}
    idPrefix="label"
    locale={locale}
    onLocaleChange={onLocaleChange}
    enabledLocales={enabledLocales}
    namePlaceholder={labelDictionary[locale].namePlaceholder}
  />
);
