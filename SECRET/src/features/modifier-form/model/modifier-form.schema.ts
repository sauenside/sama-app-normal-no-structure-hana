import { z } from "zod";
import { modifierDictionary, type Modifier, type ModifierInput, type ModifierOption } from "@/entities/modifier";
import { commonDictionary } from "@/shared/config/dictionary";
import { LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import { fillText } from "@/shared/lib/formatters";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedShape, repeatedLocales } from "@/shared/lib/localized";
import { createFieldRules } from "@/shared/lib/schemas";

// «Один», «несколько» и «без ограничения» в форме — это 1, число от 2 и null в API
const LIMIT_KINDS = ["one", "several", "unlimited"] as const;

export type LimitKind = (typeof LIMIT_KINDS)[number];

const LIMIT_MIN = 2;
const LIMIT_MAX = 100;

// Не больше 9 цифр: столько помещается в поле цены на сервере
const PRICE_PATTERN = /^\d{0,9}$/;

export const getLimitMessage = (panelLocale: Locale) =>
  fillText(modifierDictionary[panelLocale].rules.limit, { from: LIMIT_MIN, until: LIMIT_MAX });

const createOptionSchema = (panelLocale: Locale) =>
  z.object({
    // null — вариант ещё не сохранён
    id: z.string().nullable(),
    // Постоянный ключ строки: у нового варианта id ещё нет, а порядок меняется
    key: z.string(),
    ...localizedShape("name", createFieldRules(panelLocale).name),
    componentId: z.string().nullable(),
    // Строка, а не число: пустое поле — это доплата 0
    price: z.string().regex(PRICE_PATTERN, modifierDictionary[panelLocale].rules.surcharge),
    isDefault: z.boolean(),
    isActive: z.boolean(),
    isEnabled: z.boolean(),
  });

export type OptionFormValues = z.infer<ReturnType<typeof createOptionSchema>>;

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);

  return z.object({
    ...localizedShape("name", fields.name),
    ...localizedShape("description", fields.description),
    note: fields.note,
    position: fields.position,
    isRequired: z.boolean(),
    limitKind: z.enum(LIMIT_KINDS),
    // Пустое поле даёт NaN; число важно только при «несколько», это проверяет isLimitValid
    limitCount: z.number().or(z.nan()),
    isActive: z.boolean(),
    isEnabled: z.boolean(),
    options: z.array(createOptionSchema(panelLocale)).min(1, modifierDictionary[panelLocale].rules.noOptions),
  });
};

export type ModifierFormValues = z.infer<ReturnType<typeof createFormShape>>;

export const isLimitValid = ({ limitKind, limitCount }: Pick<ModifierFormValues, "limitKind" | "limitCount">) =>
  limitKind !== "several" || (Number.isInteger(limitCount) && limitCount >= LIMIT_MIN && limitCount <= LIMIT_MAX);

const toMaxSelect = ({ limitKind, limitCount }: Pick<ModifierFormValues, "limitKind" | "limitCount">) =>
  limitKind === "unlimited" ? null : limitKind === "one" ? 1 : limitCount;

// Сразу выбранных вариантов больше, чем покупателю можно выбрать
export const hasTooManyDefaults = (values: ModifierFormValues) => {
  const maxSelect = toMaxSelect(values);
  return maxSelect !== null && values.options.filter((option) => option.isDefault).length > maxSelect;
};

// panelLocale — язык текстов об ошибках. Название модификатора и каждого варианта обязательно хотя бы на одном языке.
// Одинаковых названий быть не должно ни на одном языке: покупатель не отличит варианты
export const createModifierFormSchema = (panelLocale: Locale, defaultLocale: Locale) => {
  const { rules } = commonDictionary[panelLocale];
  const { errors, rules: ownRules } = modifierDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    if (isLocalizedEmpty(values, "name")) {
      context.addIssue({ code: "custom", path: [localizedKey("name", panelLocale)], message: rules.nameRequired });
    }
    if (!isLimitValid(values)) {
      context.addIssue({ code: "custom", path: ["limitCount"], message: getLimitMessage(panelLocale) });
    }
    values.options.forEach((option, index) => {
      const addNameIssue = (locale: Locale, message: string) =>
        context.addIssue({
          code: "custom",
          path: ["options", index, localizedKey("name", locale)],
          message: fillText(ownRules.option, { number: index + 1, locale: LOCALE_LABEL[locale], message }),
        });

      if (isLocalizedEmpty(option, "name")) addNameIssue(defaultLocale, rules.nameRequired);
      for (const locale of repeatedLocales(values.options, index, "name")) {
        addNameIssue(locale, ownRules.repeatedOption);
      }
    });
    if (hasTooManyDefaults(values)) {
      context.addIssue({ code: "custom", path: ["options"], message: errors.MODIFIER_TOO_MANY_DEFAULTS });
    }
  });
};

let createdOptions = 0;

export const createOption = (): OptionFormValues => {
  createdOptions += 1;
  return {
    id: null,
    key: `new-${createdOptions}`,
    ...localizedFields("name", () => ""),
    componentId: null,
    price: "",
    isDefault: false,
    isActive: true,
    isEnabled: true,
  };
};

const toOptionValues = (option: ModifierOption): OptionFormValues => ({
  id: option.id,
  key: option.id,
  ...localizedFields("name", (key) => option[key]),
  componentId: option.componentId,
  price: option.price === 0 ? "" : String(option.price),
  isDefault: option.isDefault,
  isActive: option.isActive,
  isEnabled: option.isEnabled,
});

export const toFormValues = (modifier: Modifier | undefined, defaultPosition: number): ModifierFormValues =>
  modifier
    ? {
        ...localizedFields("name", (key) => modifier[key]),
        ...localizedFields("description", (key) => modifier[key] ?? ""),
        note: modifier.note ?? "",
        position: modifier.position,
        isRequired: modifier.isRequired,
        limitKind: modifier.maxSelect === null ? "unlimited" : modifier.maxSelect === 1 ? "one" : "several",
        limitCount: modifier.maxSelect === null || modifier.maxSelect === 1 ? LIMIT_MIN : modifier.maxSelect,
        isActive: modifier.isActive,
        isEnabled: modifier.isEnabled,
        options: modifier.options.map(toOptionValues),
      }
    : {
        ...localizedFields("name", () => ""),
        ...localizedFields("description", () => ""),
        note: "",
        position: defaultPosition,
        isRequired: false,
        limitKind: "one",
        limitCount: LIMIT_MIN,
        isActive: true,
        isEnabled: true,
        options: [createOption()],
      };

// Пустые описание и заметку сервер хранит как null
export const toModifierInput = ({ limitKind, limitCount, options, ...values }: ModifierFormValues): ModifierInput => ({
  ...values,
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
  note: values.note.trim(),
  maxSelect: toMaxSelect({ limitKind, limitCount }),
  options: options.map(({ id, key: _key, price, ...option }) => ({
    ...option,
    ...localizedFields("name", (key) => option[key].trim()),
    id: id ?? undefined,
    price: Number(price),
  })),
});
