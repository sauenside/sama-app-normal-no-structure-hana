import type { LabelDictionary } from "./ru.dictionary";

export const en: LabelDictionary = {
  nouns: {
    nominative: { one: "label", other: "labels" },
    accusative: { one: "label", other: "labels" },
  },
  total: "labels",
  empty: {
    title: "no labels yet",
    text: "create the first one, for example «new» or «hit»",
  },
  create: "create label",
  created: "label {name} created",
  searchPlaceholder: "search by name",

  namePlaceholder: "for example, new",
  preview: "how customers see it",
  color: "background color",
  emojiHint: "optional, press again to remove the emoji",
  showHint: "if turned off, the label disappears from all products",

  picker: {
    none: "no labels",
    noneOnCard: "no label",
    search: "find a label",
    empty: "no labels yet, create them in the «Labels» section",
  },

  rules: {
    color: "choose another color",
    emoji: "choose another emoji",
  },
  errors: {
    LABEL_NOT_FOUND: "label not found, it may have been deleted",
  },
};
