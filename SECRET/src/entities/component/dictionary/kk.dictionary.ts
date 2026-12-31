import type { ComponentDictionary } from "./ru.dictionary";

export const kk: ComponentDictionary = {
  nouns: {
    nominative: { other: "компонент" },
    accusative: { other: "компонентті" },
  },
  total: "компонент",
  allergensTotal: "аллерген",
  empty: {
    title: "компоненттер әлі жоқ",
    text: "біріншісін құрыңыз, мысалы «сүт» немесе «мақта»",
  },
  create: "компонент құру",
  created: "{name} компоненті құрылды",
  searchPlaceholder: "атауы мен ескертпесі бойынша іздеу",
  deleteRule: "алдымен модификаторлардан алып тастаңыз",

  filter: {
    any: "маңызды емес",
    allergensOnly: "тек аллергендер",
    withoutAllergens: "аллергенсіз",
  },

  namePlaceholder: "мысалы, сүт",
  notePlaceholder: "мысалы, кофеге арналған",
  noteHint: "сатып алушылар оны көрмейді, кофеге арналған «сүтті» пісіруге арналған «сүттен» ажыратады",
  pictureHint: "шаршы, 512 px бастап",

  allergen: "аллерген",
  allergenHint: "сатып алушы осы компоненті бар барлық өнімде ескерту көреді",
  allergenHidden: "сатып алушылар бұл аллергенді көрмейді",
  showHint: "өшірсеңіз, компонент өнімдердің құрамынан жоғалады",

  picker: {
    none: "компонентсіз",
    search: "компонентті табу",
  },

  errors: {
    COMPONENT_NOT_FOUND: "компонент табылмады, ол жойылған болуы мүмкін",
    COMPONENT_IN_USE: "жоюға болмайды: компонент модификаторда немесе өнімде бар, алдымен оны сол жерден алып тастаңыз",
  },
};
