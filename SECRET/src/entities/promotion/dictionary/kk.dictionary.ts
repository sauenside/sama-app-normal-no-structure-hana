import type { PromotionDictionary } from "./ru.dictionary";

export const kk: PromotionDictionary = {
  nouns: {
    nominative: { other: "акция" },
    accusative: { other: "акцияны" },
  },
  total: "акция",
  productsTotal: "өнім",
  empty: {
    title: "акциялар әлі жоқ",
    text: "біріншісін құрыңыз, мысалы 10% жеңілдігі бар «күн кофесі»",
  },
  create: "акция құру",
  created: "{name} акциясы құрылды",
  searchPlaceholder: "атауы мен мекенжайы бойынша іздеу",

  sort: {
    startsAt: "басталу күні",
  },
  filter: {
    anyPhase: "кез келген",
    anyDiscount: "кез келген",
  },

  discount: "жеңілдік",
  discountTypes: {
    PERCENT: "пайыз",
    AMOUNT: "сома",
    NONE: "жеңілдіксіз",
  },
  discountValue: "жеңілдік мөлшері",
  percentLabel: "мөлшері, %",
  amountLabel: "мөлшері, {sign}",
  percentPlaceholder: "мысалы, 10",
  amountPlaceholder: "мысалы, 500",

  period: "мерзімі",
  phases: {
    scheduled: "жоспарланған",
    running: "жүріп жатыр",
    ended: "аяқталған",
  },
  from: "{date} бастап",
  until: "{date} дейін",
  withoutEnd: "аяқталу мерзімі жоқ",
  startsAt: "басталуы",
  startsAtHint: "көрсетілмесе, бірден басталады",
  endsAt: "аяқталуы",
  endsAtHint: "көрсетілмесе, мерзімсіз жүреді",

  namePlaceholder: "мысалы, күн кофесі",
  descriptionPlaceholder: "акция шарттары қарапайым сөзбен",
  slugHint: "акция сілтемесінің бөлігі, әдепкі тілдегі атауынан жасалады, өзгертуге болады",

  color: "карточка түсі",
  colorHint: "таңдамасаңыз, сайт түсті өзі таңдайды, сурет болса, түс мәтіннің астына түседі",
  chooseColor: "түсті таңдау",
  removeColor: "түсті алып тастау",
  removePicture: "суретті алып тастау",
  pictureHint: "көлденең, 1200 px бастап",

  productsHint: "жеңілдік өнім бағасын азайтады, ал модификаторлардың үстеме ақысы өзгермейді",
  productsInPromotion: "акциядағы өнімдер",

  rules: {
    percent: "1 мен {count} арасындағы бүтін сан",
    amount: "1 немесе одан үлкен бүтін сан, ең көбі {count} цифр",
    period: "басталуынан кейін болуы керек",
    color: "басқа түсті таңдаңыз",
    products: "өнім табылмады, ол жойылған болуы мүмкін",
  },
  errors: {
    PROMOTION_NOT_FOUND: "акция табылмады, ол жойылған болуы мүмкін",
    PROMOTION_SLUG_TAKEN: "бұл мекенжай басқа акцияға берілген",
  },
};
