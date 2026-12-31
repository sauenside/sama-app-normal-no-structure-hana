import type { Nouns } from "@/shared/config/dictionary";
import type { PluralForms } from "@/shared/lib/formatters";

const nouns: Nouns = {
  nominative: { one: "атрибут", few: "атрибута", other: "атрибутов" },
  accusative: { one: "атрибут", few: "атрибута", other: "атрибутов" },
};

const valueNouns: PluralForms = { one: "значение", few: "значения", other: "значений" };

export const ru = {
  nouns,
  valueNouns,
  total: "атрибутов",
  empty: {
    title: "атрибутов пока нет",
    text: "создайте первый, например «размер» со значениями 40, 41, 42",
  },
  create: "создать атрибут",
  created: "атрибут {name} создан",
  searchPlaceholder: "поиск по названию и заметке",

  types: {
    LIST: "список",
    COLOR: "цвет",
    NUMBER: "число",
    BOOLEAN: "да или нет",
  },
  typeHints: {
    LIST: "готовые варианты словами, например материал: хлопок, лён, шерсть",
    COLOR: "как список, но рядом с названием кружок цвета",
    NUMBER: "число с единицей, например вес: 2 кг",
    BOOLEAN: "есть признак или нет, например водонепроницаемый",
  },

  filter: {
    type: "тип",
    any: "любой",
    filterable: "фильтр на сайте",
    anyFilterable: "не важно",
    inFilter: "есть в фильтре",
    notInFilter: "нет в фильтре",
    filterableTotal: "в фильтре",
    filterableColumn: "фильтр",
  },

  namePlaceholder: "например, материал",
  notePlaceholder: "например, для обуви",
  noteHint: "покупатели её не видят, отличает «размер» обуви от «размер» одежды",
  typeHint: "после создания тип изменить нельзя: у продуктов уже могут быть значения",
  unit: "единица",
  unitLabel: "единица измерения, {locale}",
  unitHint: "можно оставить пустой",
  unitPlaceholder: "например, кг",

  values: "значения",
  addValues: "добавить значения",
  addValuesHint: "можно сразу несколько через запятую, покупатель увидит их в этом же порядке",
  colorsPlaceholder: "например, чёрный, белый",
  valuesPlaceholder: "например, 40, 41, 42",
  nameAndColor: "название и цвет",
  valueName: "название значения",
  findValue: "найти значение",

  showHint: "если выключить, атрибут исчезнет со страницы продукта и из фильтра",
  showInFilter: "показывать в фильтре",
  showInFilterHint: "покупатель сможет искать продукты по этому атрибуту",
  numberNotInFilter: "числа в фильтр не попадают: вариантов было бы слишком много",

  rules: {
    noValues: "добавьте хотя бы одно",
    value: "значение {number}, {locale}: {message}",
  },
  errors: {
    ATTRIBUTE_NOT_FOUND: "атрибут не найден, возможно, его уже удалили",
    ATTRIBUTE_IN_USE: "нельзя удалить: атрибут есть у продукта, сначала уберите его оттуда",
    ATTRIBUTE_VALUE_IN_USE: "нельзя удалить значение: оно есть у продукта, сначала уберите его оттуда",
  },
};

export type AttributeDictionary = typeof ru;
