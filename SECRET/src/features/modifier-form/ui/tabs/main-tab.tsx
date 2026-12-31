import { modifierDictionary } from "@/entities/modifier";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { NoteField } from "@/shared/ui/form/note-field";
import type { ModifierForm } from "../../model/use-modifier-form";

type MainTabProps = {
  form: ModifierForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
};

// Название и описание на трёх языках, заметка для себя
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales }: MainTabProps) => {
  const dictionary = useDictionary(modifierDictionary);

  return (
    <>
      <LocalizedFields
        form={form}
        idPrefix="modifier"
        locale={locale}
        onLocaleChange={onLocaleChange}
        enabledLocales={enabledLocales}
        namePlaceholder={modifierDictionary[locale].namePlaceholder}
        descriptionPlaceholder={dictionary.descriptionPlaceholder}
      />

      <NoteField
        form={form}
        idPrefix="modifier"
        placeholder={dictionary.notePlaceholder}
        hint={dictionary.noteHint}
      />
    </>
  );
};
