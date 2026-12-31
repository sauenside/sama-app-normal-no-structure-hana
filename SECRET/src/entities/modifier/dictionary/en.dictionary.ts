import type { ModifierDictionary } from "./ru.dictionary";

export const en: ModifierDictionary = {
  nouns: {
    nominative: { one: "modifier", other: "modifiers" },
    accusative: { one: "modifier", other: "modifiers" },
  },
  total: "modifiers",
  requiredTotal: "required",
  optionalTotal: "optional",
  optionsTotal: "options",
  empty: {
    title: "no modifiers yet",
    text: "create the first one, for example «volume» with options 300, 400 and 500 ml",
  },
  create: "create modifier",
  created: "modifier {name} created",
  searchPlaceholder: "search by name and note",

  tabs: {
    options: "options",
    rules: "selection rules",
  },
  filter: {
    selection: "selection",
    any: "any",
    required: "required",
    optional: "optional",
  },

  selection: {
    required: "required, {limit}",
    upTo: "up to {count}",
  },

  namePlaceholder: "for example, volume",
  descriptionPlaceholder: "a hint for customers about what to choose here",
  notePlaceholder: "for example, for coffee",
  noteHint: "customers do not see it, it helps to tell identical names apart",

  optionPlaceholder: "for example, 300 ml",
  isDefault: "selected by default",
  surcharge: "surcharge, {sign}",
  addOption: "add option",

  requireSelection: "selection is required",
  requireSelectionHint: "customers cannot order the product without choosing",
  limitLabel: "how many options can be selected",
  limitCount: "how many can be selected",
  limits: {
    one: "one",
    several: "several",
    unlimited: "any number",
  },
  maximum: "no more than",

  rules: {
    limit: "a whole number from {from} to {until}",
    noOptions: "add at least one option",
    repeatedOption: "this name already exists",
    surcharge: "surcharge: a whole number from 0",
    option: "option {number}, name {locale}: {message}",
  },
  errors: {
    MODIFIER_NOT_FOUND: "modifier not found, it may have been deleted",
    MODIFIER_IN_USE: "cannot delete: a product has this modifier, remove it there first",
    MODIFIER_TOO_MANY_DEFAULTS: "more options are selected by default than can be chosen",
    MODIFIER_REPEATED_OPTION_NAME: "option names must be different",
    MODIFIER_COMPONENT_NOT_FOUND: "the selected component was not found, it may have been deleted",
  },
};
