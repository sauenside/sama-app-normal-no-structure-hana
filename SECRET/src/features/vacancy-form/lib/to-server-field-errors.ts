import { vacancyDictionary } from "@/entities/vacancy";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { type VacancyFormValues } from "../model/vacancy-form.schema";

type FormField = keyof VacancyFormValues;

// Ошибки полей из ответа API: { поле формы вакансии: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: sameFields([
    "slug",
    ...localizedKeys("name"),
    ...localizedKeys("description"),
    "position",
    "salaryFrom",
    "salaryTo",
    "contactName",
    "phone",
  ]),
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { errors, rules: ownRules } = vacancyDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        slug: rules.slugPattern,
        position: rules.position,
        phone: rules.phone,
        salaryTo: ownRules.salaryRange,
      },
      codes: {
        VACANCY_SLUG_TAKEN: { slug: errors.VACANCY_SLUG_TAKEN },
      },
    };
  },
});
