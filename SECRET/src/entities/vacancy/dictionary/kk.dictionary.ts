import type { VacancyDictionary } from "./ru.dictionary";

export const kk: VacancyDictionary = {
  nouns: {
    nominative: { other: "бос орын" },
    accusative: { other: "бос орынды" },
  },
  total: "бос орын",
  empty: {
    title: "жұмыс орындар әлі жоқ",
    text: "біріншісін құрыңыз, мысалы жалақысы мен телефоны көрсетілген «бариста»",
  },
  create: "бос орын құру",
  created: "{name} бос орны құрылды",
  searchPlaceholder: "атауы мен мекенжайы бойынша іздеу",

  employmentType: "жұмыс түрі",
  anyEmploymentType: "кез келген",
  employmentTypes: {
    FULL_TIME: "толық күн",
    PART_TIME: "қосымша жұмыс",
    TEMPORARY: "уақытша",
    INTERNSHIP: "тағылымдама",
  },

  salary: "жалақы",
  salaryPeriods: {
    HOUR: "сағатына",
    SHIFT: "ауысымға",
    MONTH: "айына",
  },
  salaryFrom: "ең аз жалақы",
  salaryTo: "ең көп жалақы",
  salaryFromLabel: "ең аз жалақы, {sign}",
  salaryToLabel: "ең көп жалақы, {sign}",
  salaryFromPlaceholder: "мысалы, 250000",
  salaryToPlaceholder: "мысалы, 300000",
  salaryPeriod: "жалақы не үшін көрсетілген",
  salaryHint: "бір өрісті ғана толтыруға болады, екеуі де бос болса, сайтта «келісім бойынша» деп жазылады",
  salaryRange: {
    from: "{from} бастап",
    until: "{until} дейін",
    between: "{from} бастап {until} дейін",
    negotiable: "келісім бойынша",
  },

  namePlaceholder: "мысалы, бариста",
  descriptionPlaceholder: "міндеттері, талаптар, кесте, абзацтар сақталады",
  slugHint: "бос орын сілтемесінің бөлігі, әдепкі тілдегі атауынан жасалады, өзгертуге болады",
  phoneHint: "осы нөмірге қоңырау шалады немесе WhatsApp арқылы жазады",
  contactName: "кімді сұрау керек",
  contactNameHint: "міндетті емес",
  contactNamePlaceholder: "Айгүл, менеджер",
  showHint: "қызметкер табылса, өшіріңіз, бос орын сайттан жоғалады",

  rules: {
    salary: "1 немесе одан үлкен бүтін сан, ең көбі {count} цифр",
    salaryRange: "«ең аз жалақы» өрісіндегіден кем болмауы керек",
  },
  errors: {
    VACANCY_NOT_FOUND: "бос орын табылмады, ол жойылған болуы мүмкін",
    VACANCY_SLUG_TAKEN: "бұл мекенжай басқа бос орынға берілген",
  },
};
