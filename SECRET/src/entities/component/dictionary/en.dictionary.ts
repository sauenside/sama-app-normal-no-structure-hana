import type { ComponentDictionary } from "./ru.dictionary";

export const en: ComponentDictionary = {
  nouns: {
    nominative: { one: "component", other: "components" },
    accusative: { one: "component", other: "components" },
  },
  total: "components",
  allergensTotal: "allergens",
  empty: {
    title: "no components yet",
    text: "create the first one, for example «milk» or «cotton»",
  },
  create: "create component",
  created: "component {name} created",
  searchPlaceholder: "search by name and note",
  deleteRule: "remove it from modifiers first",

  filter: {
    any: "any",
    allergensOnly: "allergens only",
    withoutAllergens: "without allergens",
  },

  namePlaceholder: "for example, milk",
  notePlaceholder: "for example, for coffee",
  noteHint: "customers do not see it, it tells «milk» for coffee from «milk» for baking",
  pictureHint: "square, from 512 px",

  allergen: "allergen",
  allergenHint: "customers will see a warning on all products with this component",
  allergenHidden: "customers will not see this allergen",
  showHint: "if turned off, the component disappears from product composition",

  picker: {
    none: "no component",
    search: "find a component",
  },

  errors: {
    COMPONENT_NOT_FOUND: "component not found, it may have been deleted",
    COMPONENT_IN_USE: "cannot delete: the component is used in a modifier or a product, remove it there first",
  },
};
