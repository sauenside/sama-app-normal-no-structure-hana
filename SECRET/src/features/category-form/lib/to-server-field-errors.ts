import { categoryDictionary } from "@/entities/category";
import { mediaDictionary } from "@/entities/media";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import type { CategoryFormValues } from "../model/category-form.schema";

type FormField = keyof CategoryFormValues;

// Ошибки полей из ответа API: { поле формы категории: текст }.
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([...localizedKeys("name"), ...localizedKeys("description"), "parentId", "position", "emoji", "attributeIds"]),
    // В форме картинка хранится объектом, в API — её id
    pictureId: "picture",
  },
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { rules: ownRules } = categoryDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        position: rules.position,
        emoji: mediaDictionary[locale].rules.emoji,
        picture: rules.pictureNotFound,
        parentId: ownRules.parent,
        attributeIds: ownRules.attributes,
      },
    };
  },
});
