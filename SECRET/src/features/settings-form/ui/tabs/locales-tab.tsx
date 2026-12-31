import { settingsDictionary } from "@/entities/settings";
import { LOCALE_LABEL, LOCALES } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { Checkbox } from "@/shared/ui/controls/checkbox";
import { Segmented } from "@/shared/ui/controls/segmented";
import { SettingList, SettingRow } from "@/shared/ui/form/setting-row";
import { Hint } from "@/shared/ui/primitives/hint";
import type { SettingsForm } from "../../model/use-settings-form";

// Языки сайта: галочки включают язык на витрине, сегменты выбирают язык по умолчанию
export const LocalesTab = ({ form }: { form: SettingsForm }) => {
  const dictionary = useDictionary(settingsDictionary);

  return (
    <>
      <Hint>{dictionary.enabledLocalesHint}</Hint>
      <form.Subscribe selector={(state) => state.values}>
        {({ enabledLocales, defaultLocale }) => (
          <SettingList>
            {LOCALES.map((locale) => {
              const enabled = enabledLocales.includes(locale);
              const isDefault = locale === defaultLocale;
              return (
                <SettingRow
                  key={locale}
                  controlId={`settings-locale-${locale}`}
                  label={LOCALE_LABEL[locale]}
                  hint={isDefault ? dictionary.defaultLocaleLocked : undefined}
                  control={
                    <Checkbox
                      id={`settings-locale-${locale}`}
                      checked={enabled}
                      disabled={isDefault}
                      onChange={() =>
                        form.setFieldValue(
                          "enabledLocales",
                          LOCALES.filter((value) => (value === locale ? !enabled : enabledLocales.includes(value))),
                        )
                      }
                    />
                  }
                />
              );
            })}
            <SettingRow
              controlId="settings-default-locale"
              label={dictionary.defaultLocale}
              hint={dictionary.defaultLocaleHint}
              control={
                <Segmented
                  options={enabledLocales.map((locale) => ({ value: locale, label: LOCALE_LABEL[locale] }))}
                  value={defaultLocale}
                  onChange={(value) => form.setFieldValue("defaultLocale", value)}
                />
              }
            />
          </SettingList>
        )}
      </form.Subscribe>
    </>
  );
};
