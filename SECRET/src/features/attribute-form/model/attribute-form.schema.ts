import { z } from "zod";
import {
  attributeDictionary,
  attributeTypeSchema,
  hasValues,
  type Attribute,
  type AttributeInput,
  type AttributeValue,
} from "@/entities/attribute";
import { commonDictionary } from "@/shared/config/dictionary";
import { LOCALES, LOCALE_LABEL, type Locale } from "@/shared/config/locale";
import { DEFAULT_COLOR } from "@/shared/lib/color";
import { fillText } from "@/shared/lib/formatters";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedKeys, localizedShape } from "@/shared/lib/localized";
import { NAME_MAX_LENGTH, createFieldRules } from "@/shared/lib/schemas";

const UNIT_MAX_LENGTH = 20;
const VALUES_MAX = 200;

// Правила значений и единицы зависят от типа, поэтому их проверяет superRefine
const valueSchema = z.object({
  // null — значение ещё не сохранено
  id: z.string().nullable(),
  // Постоянный ключ строки: у нового значения id ещё нет, а порядок меняется
  key: z.string(),
  ...localizedShape("name", z.string()),
  color: z.string(),
});

export type ValueFormValues = z.infer<typeof valueSchema>;

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);

  return z.object({
    ...localizedShape("name", fields.name),
    note: fields.note,
    type: attributeTypeSchema,
    ...localizedShape("unit", z.string()),
    position: fields.position,
    isFilterable: z.boolean(),
    isEnabled: z.boolean(),
    values: z.array(valueSchema),
    // Набрано в поле «добавить значения», но ещё не добавлено
    newValue: z.string(),
  });
};

export type AttributeFormValues = z.infer<ReturnType<typeof createFormShape>>;

let createdValues = 0;

const createValue = (name: string, defaultLocale: Locale): ValueFormValues => {
  createdValues += 1;
  return {
    id: null,
    key: `new-${createdValues}`,
    ...localizedFields("name", (_, locale) => (locale === defaultLocale ? name : "")),
    color: DEFAULT_COLOR,
  };
};

// Новые названия из строки «40, 41, 42»: без пустых и без тех, что уже есть в списке
const parseNewNames = ({ values, newValue }: AttributeFormValues, defaultLocale: Locale) => {
  const known = new Set(values.map((value) => value[localizedKey("name", defaultLocale)].trim().toLowerCase()));

  return newValue
    .split(",")
    .map((name) => name.trim())
    .filter((name) => {
      const key = name.toLowerCase();
      if (!key || known.has(key)) return false;
      known.add(key);
      return true;
    });
};

// Список вместе с набранным: недобавленное значение не должно теряться при сохранении
export const withNewValues = (values: AttributeFormValues, defaultLocale: Locale) => [
  ...values.values,
  ...parseNewNames(values, defaultLocale).map((name) => createValue(name, defaultLocale)),
];

// Хотя бы одно значение, и у каждого есть название
export const isValuesReady = (values: AttributeFormValues, defaultLocale: Locale) => {
  if (!hasValues(values.type)) return true;
  const count = values.values.length + parseNewNames(values, defaultLocale).length;
  return count > 0 && !values.values.some((value) => isLocalizedEmpty(value, "name"));
};

// panelLocale — язык текстов об ошибках. Название атрибута и каждого значения обязательно хотя бы на одном языке
export const createAttributeFormSchema = (panelLocale: Locale, defaultLocale: Locale) => {
  const fields = createFieldRules(panelLocale);
  const { rules } = commonDictionary[panelLocale];
  const { rules: ownRules } = attributeDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    const addIssue = (path: (string | number)[], message: string) => context.addIssue({ code: "custom", path, message });

    if (isLocalizedEmpty(values, "name")) {
      addIssue([localizedKey("name", panelLocale)], rules.nameRequired);
    }

    if (values.type === "NUMBER") {
      for (const key of localizedKeys("unit")) {
        if (values[key].trim().length > UNIT_MAX_LENGTH) {
          addIssue([key], fillText(rules.tooLong, { count: UNIT_MAX_LENGTH }));
        }
      }
    }

    if (!hasValues(values.type)) return;

    const nameTooLong = fillText(rules.tooLong, { count: NAME_MAX_LENGTH });
    const newNames = parseNewNames(values, defaultLocale);
    const count = values.values.length + newNames.length;
    if (count === 0) addIssue(["newValue"], ownRules.noValues);
    if (count > VALUES_MAX) addIssue(["newValue"], fillText(rules.tooMany, { count: VALUES_MAX }));
    if (newNames.some((name) => !fields.name.safeParse(name).success)) addIssue(["newValue"], nameTooLong);

    values.values.forEach((value, index) => {
      for (const locale of LOCALES) {
        const key = localizedKey("name", locale);
        const isMissing = locale === defaultLocale && isLocalizedEmpty(value, "name");
        if (!isMissing && fields.name.safeParse(value[key]).success) continue;
        addIssue(
          ["values", index, key],
          fillText(ownRules.value, {
            number: index + 1,
            locale: LOCALE_LABEL[locale],
            message: isMissing ? rules.nameRequired : nameTooLong,
          }),
        );
      }
    });
  });
};

const toValueFormValues = (value: AttributeValue): ValueFormValues => ({
  id: value.id,
  key: value.id,
  ...localizedFields("name", (key) => value[key]),
  color: value.color ?? DEFAULT_COLOR,
});

export const toFormValues = (attribute: Attribute | undefined, defaultPosition: number): AttributeFormValues => ({
  ...localizedFields("name", (key) => attribute?.[key] ?? ""),
  ...localizedFields("unit", (key) => attribute?.[key] ?? ""),
  note: attribute?.note ?? "",
  type: attribute?.type ?? "LIST",
  position: attribute?.position ?? defaultPosition,
  isFilterable: attribute?.isFilterable ?? true,
  isEnabled: attribute?.isEnabled ?? true,
  values: attribute?.values.map(toValueFormValues) ?? [],
  newValue: "",
});

// Пустые заметку и единицу сервер хранит как null
export const toAttributeInput = (values: AttributeFormValues, defaultLocale: Locale): Omit<AttributeInput, "type"> => ({
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("unit", (key) => (values.type === "NUMBER" ? values[key].trim() : "")),
  note: values.note.trim(),
  position: values.position,
  isFilterable: values.isFilterable,
  isEnabled: values.isEnabled,
  values: hasValues(values.type)
    ? withNewValues(values, defaultLocale).map((value) => ({
        id: value.id ?? undefined,
        ...localizedFields("name", (key) => value[key].trim()),
        color: values.type === "COLOR" ? value.color : null,
      }))
    : [],
});
