import type { PostDictionary } from "./ru.dictionary";

export const kk: PostDictionary = {
  nouns: {
    nominative: { other: "жарияланым" },
    accusative: { other: "жарияланымды" },
  },
  total: "жарияланым",
  empty: {
    title: "жарияланымдар әлі жоқ",
    text: "біріншісін құрыңыз: жаңалық немесе QR коды бар зат туралы әңгіме",
  },
  create: "жарияланым құру",
  created: "{name} жарияланымы құрылды",
  searchPlaceholder: "тақырыбы бойынша іздеу",

  tabs: {
    pictures: "фото",
  },
  sort: {
    publishedAt: "жарияланған күні",
    title: "тақырыбы",
  },

  place: "қайда көрінеді",
  places: {
    listed: "жаңалықтарда",
    unlisted: "сілтеме арқылы",
  },
  scheduled: "шығады: {date}",

  title: "тақырыбы",
  noTitle: "тақырыбы жоқ",
  untitled: "тақырыпсыз",
  titlePlaceholder: "мысалы, 1961 жылғы кофемашина",
  content: "мәтін",
  contentPlaceholder: "қалағаныңызды жазыңыз, абзацтар сақталады",
  slugHint: "жарияланым сілтемесінің бөлігі, әдепкі тілдегі тақырыптан жасалады, QR кодқа әсер етпейді",
  pictureHint: "көлденең, 1200 px бастап",

  showHint: "өшірсеңіз, жарияланым сілтеме мен QR код арқылы да ашылмайды",
  showInNews: "жаңалықтарда көрсету",
  showInNewsHint: "өшірсеңіз, жарияланым тек сілтеме немесе QR код арқылы ашылады",
  publishedAt: "жарияланған күні",
  publishedAtHint: "жаңалықтар осы күнмен реттеледі, болашақ күн қойылса, жаңалық өзі шығады",

  rules: {
    title: "тақырыбын кемінде бір тілде енгізіңіз",
    pictures: "фото табылмады немесе жүктелмеді, оны қайта жүктеңіз",
  },
  errors: {
    POST_NOT_FOUND: "жарияланым табылмады, ол жойылған болуы мүмкін",
    POST_SLUG_TAKEN: "бұл мекенжай басқа жарияланымға берілген",
  },
};
