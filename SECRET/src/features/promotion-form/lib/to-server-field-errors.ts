import { promotionDictionary } from "@/entities/promotion";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { type PromotionFormValues } from "../model/promotion-form.schema";

type FormField = keyof PromotionFormValues;

// Ошибки полей из ответа API: { поле формы акции: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([
      "slug",
      ...localizedKeys("name"),
      ...localizedKeys("description"),
      "position",
      "discountValue",
      "startsAt",
      "endsAt",
      "color",
    ]),
    // В форме картинка хранится объектом, в API — id картинки
    pictureId: "picture",
    productIds: "products",
  },
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { errors, rules: ownRules } = promotionDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        slug: rules.slugPattern,
        position: rules.position,
        picture: rules.pictureNotFound,
        endsAt: ownRules.period,
        color: ownRules.color,
        products: ownRules.products,
      },
      codes: {
        PROMOTION_SLUG_TAKEN: { slug: errors.PROMOTION_SLUG_TAKEN },
      },
    };
  },
});
