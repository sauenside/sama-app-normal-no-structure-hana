import { z } from "zod";
import { mediaSchema } from "@/entities/media";
import { productRefSchema } from "@/entities/product";
import { discountTypeSchema, promotionDictionary, type Promotion, type PromotionInput } from "@/entities/promotion";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { INCOMPLETE_DATE, fromDateInput, toDateInput } from "@/shared/lib/date-input";
import { fillText } from "@/shared/lib/formatters";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedShape } from "@/shared/lib/localized";
import { createFieldRules } from "@/shared/lib/schemas";

// Те же границы проверяет сервер
const DISCOUNT_MAX = { PERCENT: 100, AMOUNT: 999_999_999 } as const;

const AMOUNT_DIGITS_MAX = 9;
const PRODUCTS_MAX = 1000;

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);
  const { rules } = commonDictionary[panelLocale];
  const dateRule = z.string().refine((value) => value !== INCOMPLETE_DATE, rules.date);

  return z.object({
    slug: fields.slug,
    // true, пока адрес не меняли вручную: тогда он собирается из названия
    slugAuto: z.boolean(),
    ...localizedShape("name", fields.name),
    ...localizedShape("description", fields.description),
    position: fields.position,
    discountType: discountTypeSchema,
    // Только цифры; важно, если скидка есть, это проверяет isDiscountValid
    discountValue: z.string(),
    // Местное время «2026-12-31T23:59», пусто — без границы
    startsAt: dateRule,
    endsAt: dateRule,
    picture: mediaSchema.nullable(),
    // null — сайт выбирает сам
    color: z.string().nullable(),
    products: z.array(productRefSchema).max(PRODUCTS_MAX, fillText(rules.tooMany, { count: PRODUCTS_MAX })),
    isActive: z.boolean(),
    isEnabled: z.boolean(),
  });
};

export type PromotionFormValues = z.infer<ReturnType<typeof createFormShape>>;

export const isDiscountValid = ({
  discountType,
  discountValue,
}: Pick<PromotionFormValues, "discountType" | "discountValue">) => {
  const value = Number(discountValue);
  return discountType === "NONE" || (value >= 1 && value <= DISCOUNT_MAX[discountType]);
};

// Даты в одном формате, поэтому строки сравниваются как время
export const isPeriodValid = ({ startsAt, endsAt }: Pick<PromotionFormValues, "startsAt" | "endsAt">) =>
  !startsAt || !endsAt || [startsAt, endsAt].includes(INCOMPLETE_DATE) || endsAt > startsAt;

// panelLocale — язык текстов об ошибках. Название обязательно хотя бы на одном языке
export const createPromotionFormSchema = (panelLocale: Locale) => {
  const { rules } = commonDictionary[panelLocale];
  const { rules: ownRules } = promotionDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    if (isLocalizedEmpty(values, "name")) {
      context.addIssue({ code: "custom", path: [localizedKey("name", panelLocale)], message: rules.nameRequired });
    }
    if (!isDiscountValid(values)) {
      const message =
        values.discountType === "PERCENT"
          ? fillText(ownRules.percent, { count: DISCOUNT_MAX.PERCENT })
          : fillText(ownRules.amount, { count: AMOUNT_DIGITS_MAX });
      context.addIssue({ code: "custom", path: ["discountValue"], message });
    }
    if (!isPeriodValid(values)) {
      context.addIssue({ code: "custom", path: ["endsAt"], message: ownRules.period });
    }
  });
};

export const toFormValues = (promotion: Promotion | undefined, defaultPosition: number): PromotionFormValues =>
  promotion
    ? {
        slug: promotion.slug,
        slugAuto: false,
        ...localizedFields("name", (key) => promotion[key]),
        ...localizedFields("description", (key) => promotion[key] ?? ""),
        position: promotion.position,
        discountType: promotion.discountType,
        discountValue: promotion.discountValue === null ? "" : String(promotion.discountValue),
        startsAt: toDateInput(promotion.startsAt),
        endsAt: toDateInput(promotion.endsAt),
        picture: promotion.picture,
        color: promotion.color,
        products: promotion.products,
        isActive: promotion.isActive,
        isEnabled: promotion.isEnabled,
      }
    : {
        slug: "",
        slugAuto: true,
        ...localizedFields("name", () => ""),
        ...localizedFields("description", () => ""),
        position: defaultPosition,
        discountType: "PERCENT",
        discountValue: "",
        startsAt: "",
        endsAt: "",
        picture: null,
        color: null,
        products: [],
        isActive: true,
        isEnabled: true,
      };

// Пустое описание сервер хранит как null; у акции без скидки значение не отправляем
export const toPromotionInput = ({
  picture,
  products,
  slugAuto: _slugAuto,
  ...values
}: PromotionFormValues): PromotionInput => ({
  ...values,
  slug: values.slug.trim(),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  discountValue: values.discountType === "NONE" ? null : Number(values.discountValue),
  startsAt: fromDateInput(values.startsAt),
  endsAt: fromDateInput(values.endsAt),
  pictureId: picture?.id ?? null,
  productIds: products.map(({ id }) => id),
});
