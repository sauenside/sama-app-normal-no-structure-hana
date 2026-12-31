import type { CategoryDictionary } from "./ru.dictionary";

export const kk: CategoryDictionary = {
  nouns: {
    nominative: { other: "санат" },
    accusative: { other: "санатты" },
  },
  subcategoryNouns: { other: "ішкі санат" },
  total: "санат",
  rootsTotal: "негізгі",
  subcategoriesTotal: "ішкі санат",
  productsTotal: "өнім",
  empty: {
    title: "санаттар әлі жоқ",
    text: "бірінші санатты құрыңыз, ішкі санаттарды оған «Әрекеттер» арқылы қосуға болады",
  },
  create: "санат құру",
  created: "{name} санаты құрылды",
  subcategoryCreated: "{name} ішкі санаты құрылды",
  searchPlaceholder: "кез келген тілдегі атауы бойынша іздеу",
  deleteRule: "тек ішкі санаттары мен өнімдері жоқ санаттарды жоюға болады",
  addSubcategory: "ішкі санат қосу",
  singleRootOnly: "бір негізгі санатты",

  tabs: {
    placement: "орналасуы",
  },
  sort: {
    products: "өнімдер саны",
  },
  filter: {
    allLevels: "барлық деңгей",
    rootsOnly: "тек негізгілері",
    anyMedia: "кез келген",
    noMedia: "безендірусіз",
    withProducts: "өнімдері бар",
    withoutProducts: "өнімдері жоқ",
  },

  root: "негізгі санат",
  subcategoryOf: "{name} ішкі санаты",
  namePlaceholder: "мысалы, сүт өнімдері",
  descriptionPlaceholder: "санатта не бар екені туралы қысқаша",
  pictureHint: "шаршы, 512 px бастап",

  parent: "жоғарғы санат",
  noParent: "жоқ, негізгі",
  parentLocked: "негізгі, ішінде {items} бар, сондықтан оны ауыстыруға болмайды",
  parentHidden: "{name} жоғарғы санаты жасырылған, сондықтан сатып алушылар бұл санатты да көрмейді",

  noAttributes: "атрибуттар әлі жоқ, оларды «Атрибуттар» бөлімінде құрыңыз",
  attributesHint: "бұл сипаттамалар санаттың және оның барлық ішкі санаттарының өнімдерінде толтырылады",
  parentAttributesHint: "{name} санатының атрибуттары қолданылып тұр, мұнда өзіңіздікін қосуға болады",

  picker: {
    label: "санатты таңдаңыз",
    search: "санатты табу",
    empty: "санаттар әлі жоқ, алдымен кемінде біреуін құрыңыз",
  },

  board: {
    subcategories: "ішкі санаттар",
    product: "өнім",
    vertical: "тік",
    horizontal: "көлденең",
    changeOrder: "ретін өзгерту",
    saveOrder: "ретін сақтау",
    orderSaved: "жаңа рет сақталды",
    empty: "санаттар әлі жоқ, біріншісін құрыңыз",
    notLoaded: "мәзірді жүктеу мүмкін болмады, бетті жаңартыңыз",
    productsNotLoaded: "өнімдерді жүктеу мүмкін болмады, бетті жаңартыңыз",
  },

  rules: {
    parent: "жоғарғы санат табылмады, басқасын таңдаңыз",
    attributes: "атрибут табылмады, ол жойылған болуы мүмкін",
  },
  errors: {
    CATEGORY_NOT_FOUND: "санат табылмады, ол жойылған болуы мүмкін",
    CATEGORY_DEPTH_EXCEEDED:
      "деңгей екеу ғана: ішкі санатты жоғарғы санат етуге, ал ішкі санаттары бар санатты ішкі санат етуге болмайды",
    CATEGORY_HAS_CHILDREN: "жоюға болмайды: санатта ішкі санаттар бар, тізімді жаңартып, таңдауды тексеріңіз",
    CATEGORY_HAS_PRODUCTS: "жоюға болмайды: санатта өнімдер бар, алдымен оларды ауыстырыңыз немесе жойыңыз",
    PICTURE_NOT_FOUND: "сурет табылмады, оны қайта жүктеңіз",
  },
};
