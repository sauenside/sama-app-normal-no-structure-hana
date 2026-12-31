import { attributeDictionary } from "@/entities/attribute";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { type AttributeFormValues } from "../model/attribute-form.schema";

type FormField = keyof AttributeFormValues;

// Ошибки полей из ответа API: { поле формы атрибута: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([...localizedKeys("name"), ...localizedKeys("unit"), "note", "position"]),
    // Ошибка всего списка показывается у поля, которым его пополняют
    values: "newValue",
  },
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { errors, rules: ownRules } = attributeDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        position: rules.position,
        newValue: ownRules.noValues,
      },
      codes: {
        ATTRIBUTE_VALUE_IN_USE: { newValue: errors.ATTRIBUTE_VALUE_IN_USE },
      },
    };
  },
});
