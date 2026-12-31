import { postDictionary } from "@/entities/post";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { type PostFormValues } from "../model/post-form.schema";

type FormField = keyof PostFormValues;

// Ошибки полей из ответа API: { поле формы публикации: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields(["slug", ...localizedKeys("title"), ...localizedKeys("content"), "publishedAt"]),
    // В форме фото хранятся объектами, в API — их id
    pictureIds: "pictures",
  },
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { errors, rules: ownRules } = postDictionary[locale];

    return {
      fields: {
        ...localizedFields("title", () => ownRules.title),
        slug: rules.slugPattern,
        publishedAt: rules.date,
        pictures: ownRules.pictures,
      },
      codes: {
        POST_SLUG_TAKEN: { slug: errors.POST_SLUG_TAKEN },
      },
    };
  },
});
