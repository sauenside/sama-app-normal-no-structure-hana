import { promotionDictionary } from "@/entities/promotion";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { localizedKeys, localizedLabels, isLocalizedEmpty } from "@/shared/lib/localized";
import { isDiscountValid, isPeriodValid, type PromotionFormValues } from "./promotion-form.schema";

export type FormTab = "main" | "terms" | "products" | "picture" | "visibility" | "info";

export const FORM_TABS: readonly FormTab[] = ["main", "terms", "products", "picture", "visibility", "info"];

// На какой вкладке поле: туда переключаемся, если в нём ошибка
export const FIELD_TAB: Partial<Record<keyof PromotionFormValues, FormTab>> = {
  ...Object.fromEntries([...localizedKeys("name"), ...localizedKeys("description")].map((key) => [key, "main"])),
  slug: "main",
  discountValue: "terms",
  startsAt: "terms",
  endsAt: "terms",
  products: "products",
  picture: "picture",
  color: "picture",
  position: "visibility",
};

// Подписи полей на языке панели для уведомления об ошибках, в порядке формы
export const getFieldLabels = (locale: Locale): Partial<Record<keyof PromotionFormValues, string>> => {
  const { fields, pages } = commonDictionary[locale];
  const dictionary = promotionDictionary[locale];

  return {
    ...localizedLabels("name", fields.name),
    ...localizedLabels("description", fields.description),
    slug: fields.slug,
    discountValue: dictionary.discountValue,
    startsAt: dictionary.startsAt,
    endsAt: dictionary.endsAt,
    products: pages.products,
    picture: fields.picture,
    color: dictionary.color,
    position: fields.position,
  };
};

// Точка на вкладке, где что-то не заполнено
export const getTabWarnings = (values: PromotionFormValues): Partial<Record<FormTab, boolean>> => ({
  main: isLocalizedEmpty(values, "name"),
  terms: !isDiscountValid(values) || !isPeriodValid(values),
});
