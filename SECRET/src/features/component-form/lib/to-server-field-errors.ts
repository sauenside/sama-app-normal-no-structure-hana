import { mediaDictionary } from "@/entities/media";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import type { ComponentFormValues } from "../model/component-form.schema";

type FormField = keyof ComponentFormValues;

// Ошибки полей из ответа API: { поле формы компонента: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([...localizedKeys("name"), "note", "position", "emoji"]),
    // В форме картинка хранится объектом, в API — её id
    pictureId: "picture",
  },
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        position: rules.position,
        emoji: mediaDictionary[locale].rules.emoji,
        picture: rules.pictureNotFound,
      },
    };
  },
});
