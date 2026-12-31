import type { AttributeDictionary } from "./ru.dictionary";

export const kk: AttributeDictionary = {
  nouns: {
    nominative: { other: "атрибут" },
    accusative: { other: "атрибутты" },
  },
  valueNouns: { other: "мән" },
  total: "атрибут",
  empty: {
    title: "атрибуттар әлі жоқ",
    text: "біріншісін құрыңыз, мысалы 40, 41, 42 мәндері бар «өлшем»",
  },
  create: "атрибут құру",
  created: "{name} атрибуты құрылды",
  searchPlaceholder: "атауы мен ескертпесі бойынша іздеу",

  types: {
    LIST: "тізім",
    COLOR: "түс",
    NUMBER: "сан",
    BOOLEAN: "иә немесе жоқ",
  },
  typeHints: {
    LIST: "сөзбен жазылған дайын нұсқалар, мысалы материал: мақта, зығыр, жүн",
    COLOR: "тізім сияқты, бірақ атауының жанында түс дөңгелегі бар",
    NUMBER: "бірлігі бар сан, мысалы салмағы: 2 кг",
    BOOLEAN: "белгі бар немесе жоқ, мысалы су өткізбейтін",
  },

  filter: {
    type: "түрі",
    any: "кез келген",
    filterable: "сайттағы сүзгі",
    anyFilterable: "маңызды емес",
    inFilter: "сүзгіде бар",
    notInFilter: "сүзгіде жоқ",
    filterableTotal: "сүзгіде",
    filterableColumn: "сүзгі",
  },

  namePlaceholder: "мысалы, материал",
  notePlaceholder: "мысалы, аяқ киімге арналған",
  noteHint: "сатып алушылар оны көрмейді, аяқ киім «өлшемін» киім «өлшемінен» ажыратады",
  typeHint: "құрылғаннан кейін түрін өзгертуге болмайды: өнімдерде мәндер болуы мүмкін",
  unit: "бірлігі",
  unitLabel: "өлшем бірлігі, {locale}",
  unitHint: "бос қалдыруға болады",
  unitPlaceholder: "мысалы, кг",

  values: "мәндері",
  addValues: "мәндер қосу",
  addValuesHint: "үтір арқылы бірден бірнешеуін қосуға болады, сатып алушы оларды осы ретпен көреді",
  colorsPlaceholder: "мысалы, қара, ақ",
  valuesPlaceholder: "мысалы, 40, 41, 42",
  nameAndColor: "атауы мен түсі",
  valueName: "мәннің атауы",
  findValue: "мәнді табу",

  showHint: "өшірсеңіз, атрибут өнім бетінен және сүзгіден жоғалады",
  showInFilter: "сүзгіде көрсету",
  showInFilterHint: "сатып алушы өнімдерді осы атрибут бойынша іздей алады",
  numberNotInFilter: "сандар сүзгіге кірмейді: нұсқалар тым көп болар еді",

  rules: {
    noValues: "кемінде біреуін қосыңыз",
    value: "{number} мән, {locale}: {message}",
  },
  errors: {
    ATTRIBUTE_NOT_FOUND: "атрибут табылмады, ол жойылған болуы мүмкін",
    ATTRIBUTE_IN_USE: "жоюға болмайды: атрибут өнімде бар, алдымен оны сол жерден алып тастаңыз",
    ATTRIBUTE_VALUE_IN_USE: "мәнді жоюға болмайды: ол өнімде бар, алдымен оны сол жерден алып тастаңыз",
  },
};
