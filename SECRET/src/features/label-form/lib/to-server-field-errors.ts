import { labelDictionary } from "@/entities/label";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { type LabelFormValues } from "../model/label-form.schema";

type FormField = keyof LabelFormValues;

// Ошибки полей из ответа API: { поле формы метки: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: sameFields([...localizedKeys("name"), "position", "color", "emoji"]),
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { rules: ownRules } = labelDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        position: rules.position,
        ...ownRules,
      },
    };
  },
});
