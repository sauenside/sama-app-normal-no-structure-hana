import { businessDictionary } from "@/entities/business";
import { LOCALES, type Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { localizedKey } from "@/shared/lib/localized";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { LocaleSwitch } from "@/shared/ui/form/locale-switch";
import { LocalePanel } from "@/shared/ui/form/localized-fields";
import type { BusinessForm } from "../../model/use-business-form";
import { PhonesField } from "./phones-field";
import { TextField } from "./text-field";

type ContactsTabProps = {
  form: BusinessForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

// Как связаться и как найти
export const ContactsTab = ({ form, locale, onLocaleChange }: ContactsTabProps) => {
  const dictionary = useDictionary(businessDictionary);

  return (
    <>
      <TextField
        form={form}
        name="email"
        label={dictionary.email}
        type="email"
        placeholder="hello@milady.com"
      />

      {LOCALES.map((value) => (
        <LocalePanel key={value} value={value} locale={locale}>
          <form.Field name={localizedKey("address", value)}>
            {(field) => (
              <Field
                label={dictionary.address}
                htmlFor={`business-address-${value}`}
                aside={
                  <LocaleSwitch
                    locale={locale}
                    onLocaleChange={onLocaleChange}
                    getHint={(other) =>
                      form.getFieldValue(localizedKey("address", other)).trim()
                        ? undefined
                        : dictionary.noAddress
                    }
                  />
                }
              >
                <Input
                  id={`business-address-${value}`}
                  value={field.state.value}
                  placeholder={dictionary.addressPlaceholder}
                  invalid={field.state.meta.errors.length > 0}
                  onChange={(event) => field.handleChange(event.target.value)}
                />
              </Field>
            )}
          </form.Field>
        </LocalePanel>
      ))}

      <TextField
        form={form}
        name="mapUrl"
        label={dictionary.mapUrl}
        type="url"
        placeholder="https://2gis.kz/…"
        hint={dictionary.mapUrlHint}
      />
      <TextField
        form={form}
        name="siteUrl"
        label={dictionary.siteUrl}
        type="url"
        placeholder="https://milady.com"
        hint={dictionary.siteUrlHint}
      />

      <PhonesField form={form} />
    </>
  );
};
