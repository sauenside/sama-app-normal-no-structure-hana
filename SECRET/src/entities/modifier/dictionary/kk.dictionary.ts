import type { ModifierDictionary } from "./ru.dictionary";

export const kk: ModifierDictionary = {
  nouns: {
    nominative: { other: "модификатор" },
    accusative: { other: "модификаторды" },
  },
  total: "модификатор",
  requiredTotal: "міндетті",
  optionalTotal: "міндетті емес",
  optionsTotal: "нұсқа",
  empty: {
    title: "модификаторлар әлі жоқ",
    text: "біріншісін құрыңыз, мысалы 300, 400 және 500 мл нұсқалары бар «көлем»",
  },
  create: "модификатор құру",
  created: "{name} модификаторы құрылды",
  searchPlaceholder: "атауы мен ескертпесі бойынша іздеу",

  tabs: {
    options: "нұсқалар",
    rules: "таңдау ережелері",
  },
  filter: {
    selection: "таңдау",
    any: "кез келген",
    required: "міндетті",
    optional: "міндетті емес",
  },

  selection: {
    required: "міндетті, {limit}",
    upTo: "ең көбі {count}",
  },

  namePlaceholder: "мысалы, көлемі",
  descriptionPlaceholder: "сатып алушыға мұнда не таңдалатыны туралы кеңес",
  notePlaceholder: "мысалы, кофеге арналған",
  noteHint: "сатып алушылар оны көрмейді, бірдей атауларды ажыратуға көмектеседі",

  optionPlaceholder: "мысалы, 300 мл",
  isDefault: "әдепкі",
  surcharge: "үстеме ақы, {sign}",
  addOption: "нұсқа қосу",

  requireSelection: "міндетті түрде таңдау",
  requireSelectionHint: "таңдамаса, сатып алушы өнімге тапсырыс бере алмайды",
  limitLabel: "қанша нұсқаны таңдауға болады",
  limitCount: "қаншасын таңдауға болады",
  limits: {
    one: "біреу",
    several: "бірнешеу",
    unlimited: "шектеусіз",
  },
  maximum: "ең көбі",

  rules: {
    limit: "{from} мен {until} арасындағы бүтін сан",
    noOptions: "кемінде бір нұсқа қосыңыз",
    repeatedOption: "мұндай атау бар",
    surcharge: "үстеме ақы: 0 немесе одан үлкен бүтін сан",
    option: "{number} нұсқа, атауы {locale}: {message}",
  },
  errors: {
    MODIFIER_NOT_FOUND: "модификатор табылмады, ол жойылған болуы мүмкін",
    MODIFIER_IN_USE: "жоюға болмайды: модификатор өнімде бар, алдымен оны сол жерден алып тастаңыз",
    MODIFIER_TOO_MANY_DEFAULTS: "әдепкі белгіленген нұсқалар таңдауға болатын саннан көп",
    MODIFIER_REPEATED_OPTION_NAME: "нұсқалардың атаулары әртүрлі болуы керек",
    MODIFIER_COMPONENT_NOT_FOUND: "таңдалған компонент табылмады, ол жойылған болуы мүмкін",
  },
};
