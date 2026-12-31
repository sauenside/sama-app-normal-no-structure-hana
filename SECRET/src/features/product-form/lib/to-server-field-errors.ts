import { mediaDictionary } from "@/entities/media";
import { productDictionary } from "@/entities/product";
import { commonDictionary } from "@/shared/config/dictionary";
import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { localizedFields, localizedKeys } from "@/shared/lib/localized";
import { type ProductFormValues } from "../model/product-form.schema";

type FormField = keyof ProductFormValues;

// Ошибки полей из ответа API: { поле формы продукта: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: {
    ...sameFields([
      ...localizedKeys("name"),
      ...localizedKeys("description"),
      "categoryId",
      "slug",
      "sku",
      "wait",
      "position",
      "price",
      "attributes",
      "variants",
      "components",
      "modifiers",
      "labelIds",
      "emoji",
      "availableFrom",
      "availableUntil",
      "bundleGroups",
    ]),
    // В форме фото и продукты хранятся объектами, в API — их id
    pictureIds: "pictures",
    recommendationIds: "recommendations",
  },
  rowLists: ["variants", "components", "bundleGroups"],
  getMessages: (locale) => {
    const { rules } = commonDictionary[locale];
    const { errors, serverRules } = productDictionary[locale];

    return {
      fields: {
        ...localizedFields("name", () => rules.nameRequired),
        slug: rules.slugPattern,
        position: rules.position,
        emoji: mediaDictionary[locale].rules.emoji,
        availableFrom: rules.timePair,
        availableUntil: rules.timePair,
        categoryId: serverRules.category,
        pictures: serverRules.pictures,
        attributes: serverRules.attributes,
        variants: serverRules.variants,
        components: serverRules.components,
        modifiers: serverRules.modifiers,
        labelIds: serverRules.labels,
        bundleGroups: serverRules.bundleGroups,
        recommendations: errors.PRODUCT_NOT_FOUND,
      },
      codes: {
        PRODUCT_SLUG_TAKEN: { slug: errors.PRODUCT_SLUG_TAKEN },
        PRODUCT_SKU_TAKEN: { sku: errors.PRODUCT_SKU_TAKEN, variants: errors.PRODUCT_SKU_TAKEN },
        PRODUCT_VARIANTS_IN_BUNDLE: { variants: errors.PRODUCT_VARIANTS_IN_BUNDLE },
      },
    };
  },
});
