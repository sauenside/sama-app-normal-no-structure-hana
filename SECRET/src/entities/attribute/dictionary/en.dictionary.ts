import type { AttributeDictionary } from "./ru.dictionary";

export const en: AttributeDictionary = {
  nouns: {
    nominative: { one: "attribute", other: "attributes" },
    accusative: { one: "attribute", other: "attributes" },
  },
  valueNouns: { one: "value", other: "values" },
  total: "attributes",
  empty: {
    title: "no attributes yet",
    text: "create the first one, for example «size» with values 40, 41, 42",
  },
  create: "create attribute",
  created: "attribute {name} created",
  searchPlaceholder: "search by name and note",

  types: {
    LIST: "list",
    COLOR: "color",
    NUMBER: "number",
    BOOLEAN: "yes or no",
  },
  typeHints: {
    LIST: "ready options in words, for example material: cotton, linen, wool",
    COLOR: "same as a list, with a color dot next to the name",
    NUMBER: "a number with a unit, for example weight: 2 kg",
    BOOLEAN: "a feature is there or not, for example waterproof",
  },

  filter: {
    type: "type",
    any: "any",
    filterable: "filter on the site",
    anyFilterable: "any",
    inFilter: "in the filter",
    notInFilter: "not in the filter",
    filterableTotal: "in the filter",
    filterableColumn: "filter",
  },

  namePlaceholder: "for example, material",
  notePlaceholder: "for example, for shoes",
  noteHint: "customers do not see it, it tells shoe «size» from clothing «size»",
  typeHint: "the type cannot be changed after creation: products may already have values",
  unit: "unit",
  unitLabel: "unit of measure, {locale}",
  unitHint: "can be left empty",
  unitPlaceholder: "for example, kg",

  values: "values",
  addValues: "add values",
  addValuesHint: "you can add several at once, separated by commas, customers see them in the same order",
  colorsPlaceholder: "for example, black, white",
  valuesPlaceholder: "for example, 40, 41, 42",
  nameAndColor: "name and color",
  valueName: "value name",
  findValue: "find a value",

  showHint: "if turned off, the attribute disappears from the product page and the filter",
  showInFilter: "show in the filter",
  showInFilterHint: "customers will be able to find products by this attribute",
  numberNotInFilter: "numbers are not in the filter: there would be too many options",

  rules: {
    noValues: "add at least one",
    value: "value {number}, {locale}: {message}",
  },
  errors: {
    ATTRIBUTE_NOT_FOUND: "attribute not found, it may have been deleted",
    ATTRIBUTE_IN_USE: "cannot delete: a product has this attribute, remove it there first",
    ATTRIBUTE_VALUE_IN_USE: "cannot delete the value: a product has it, remove it there first",
  },
};
