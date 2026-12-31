import type { Nouns } from "@/shared/config/dictionary";

const nouns: Nouns = {
  nominative: { one: "модификатор", few: "модификатора", other: "модификаторов" },
  accusative: { one: "модификатор", few: "модификатора", other: "модификаторов" },
};

export const ru = {
  nouns,
  total: "модификаторов",
  requiredTotal: "обязательных",
  optionalTotal: "необязательных",
  optionsTotal: "вариантов",
  empty: {
    title: "модификаторов пока нет",
    text: "создайте первый, например «объём» с вариантами 300, 400 и 500 мл",
  },
  create: "создать модификатор",
  created: "модификатор {name} создан",
  searchPlaceholder: "поиск по названию и заметке",

  tabs: {
    options: "варианты",
    rules: "правила выбора",
  },
  filter: {
    selection: "выбор",
    any: "любой",
    required: "обязательный",
    optional: "необязательный",
  },

  // «обязательно, 1», «до 3», «сколько угодно»
  selection: {
    required: "обязательно, {limit}",
    upTo: "до {count}",
  },

  namePlaceholder: "например, объём",
  descriptionPlaceholder: "подсказка покупателю, что здесь выбирают",
  notePlaceholder: "например, для кофе",
  noteHint: "покупатели её не видят, помогает отличить одинаковые названия",

  optionPlaceholder: "например, 300 мл",
  isDefault: "по умолчанию",
  surcharge: "доплата, {sign}",
  addOption: "добавить вариант",

  requireSelection: "обязательно выбрать",
  requireSelectionHint: "без выбора покупатель не сможет заказать продукт",
  limitLabel: "сколько вариантов можно выбрать",
  limitCount: "сколько можно выбрать",
  limits: {
    one: "один",
    several: "несколько",
    unlimited: "сколько угодно",
  },
  maximum: "не больше",

  rules: {
    limit: "целое число от {from} до {until}",
    noOptions: "добавьте хотя бы один вариант",
    repeatedOption: "такое название уже есть",
    surcharge: "доплата: целое число от 0",
    option: "вариант {number}, название {locale}: {message}",
  },
  errors: {
    MODIFIER_NOT_FOUND: "модификатор не найден, возможно, его уже удалили",
    MODIFIER_IN_USE: "нельзя удалить: модификатор есть у продукта, сначала уберите его оттуда",
    MODIFIER_TOO_MANY_DEFAULTS: "по умолчанию отмечено больше вариантов, чем можно выбрать",
    MODIFIER_REPEATED_OPTION_NAME: "названия вариантов должны отличаться",
    MODIFIER_COMPONENT_NOT_FOUND: "выбранный компонент не найден, возможно, его уже удалили",
  },
};

export type ModifierDictionary = typeof ru;
