import { componentDictionary } from "@/entities/component";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { Switch } from "@/shared/ui/controls/switch";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { NoteField } from "@/shared/ui/form/note-field";
import { SettingList, SettingRow } from "@/shared/ui/form/setting-row";
import type { ComponentForm } from "../../model/use-component-form";

type MainTabProps = {
  form: ComponentForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
};

// Название на трёх языках, заметка для себя и пометка «аллерген»
export const MainTab = ({ form, locale, onLocaleChange, enabledLocales }: MainTabProps) => {
  const dictionary = useDictionary(componentDictionary);

  return (
    <>
      <LocalizedFields
        form={form}
        idPrefix="component"
        locale={locale}
        onLocaleChange={onLocaleChange}
        enabledLocales={enabledLocales}
        namePlaceholder={componentDictionary[locale].namePlaceholder}
      />

      <NoteField
        form={form}
        idPrefix="component"
        placeholder={dictionary.notePlaceholder}
        hint={dictionary.noteHint}
      />

      <SettingList>
        <form.Field name="isAllergen">
          {(field) => (
            <SettingRow
              controlId="component-allergen"
              label={dictionary.allergen}
              hint={dictionary.allergenHint}
              control={
                <Switch
                  id="component-allergen"
                  checked={field.state.value}
                  onChange={(value) => field.handleChange(value)}
                />
              }
            />
          )}
        </form.Field>
      </SettingList>
    </>
  );
};
