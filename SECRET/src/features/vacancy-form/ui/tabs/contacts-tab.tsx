import { vacancyDictionary } from "@/entities/vacancy";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import type { VacancyForm } from "../../model/use-vacancy-form";

// Кому звонить или писать по вакансии
export const ContactsTab = ({ form }: { form: VacancyForm }) => {
  const dictionary = useDictionary(vacancyDictionary);
  const common = useDictionary(commonDictionary);

  return (
    <>
      <form.Field name="phone">
        {(field) => (
          <Field label={common.fields.phone} htmlFor="vacancy-phone" hint={dictionary.phoneHint}>
            <Input
              id="vacancy-phone"
              type="tel"
              autoComplete="off"
              value={field.state.value}
              placeholder="+7 700 000 00 00"
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          </Field>
        )}
      </form.Field>

      <form.Field name="contactName">
        {(field) => (
          <Field label={dictionary.contactName} htmlFor="vacancy-contact-name" hint={dictionary.contactNameHint}>
            <Input
              id="vacancy-contact-name"
              autoComplete="off"
              textCase="none"
              value={field.state.value}
              placeholder={dictionary.contactNamePlaceholder}
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          </Field>
        )}
      </form.Field>
    </>
  );
};
