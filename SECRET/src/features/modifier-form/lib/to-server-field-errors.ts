import { modifierDictionary } from "@/entities/modifier";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { getLimitMessage, type ModifierFormValues } from "../model/modifier-form.schema";

type FormField = keyof ModifierFormValues;

// Ошибки полей из ответа API: { поле формы модификатора: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([...localizedKeys("name"), ...localizedKeys("description"), "note", "position", "options"]),
    maxSelect: "limitCount",
  },
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { errors } = modifierDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        position: rules.position,
        limitCount: getLimitMessage(locale),
      },
      codes: {
        MODIFIER_TOO_MANY_DEFAULTS: { options: errors.MODIFIER_TOO_MANY_DEFAULTS },
        MODIFIER_REPEATED_OPTION_NAME: { options: errors.MODIFIER_REPEATED_OPTION_NAME },
        MODIFIER_COMPONENT_NOT_FOUND: { options: errors.MODIFIER_COMPONENT_NOT_FOUND },
      },
    };
  },
});
