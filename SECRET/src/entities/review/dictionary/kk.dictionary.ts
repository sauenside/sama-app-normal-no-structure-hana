import type { ReviewDictionary } from "./ru.dictionary";

export const kk: ReviewDictionary = {
  nouns: {
    nominative: { other: "жазба" },
    accusative: { other: "жазбаны" },
  },
  starNouns: { other: "жұлдыз" },
  total: "барлығы",
  averageRating: "орташа баға",
  empty: {
    title: "пікірлер әлі жоқ",
    text: "сатып алушылар сайтта жазғанда, олар осында шығады",
  },
  searchPlaceholder: "аты, мәтіні мен байланысы бойынша іздеу",

  types: {
    REVIEW: "пікір",
    SUGGESTION: "ұсыныс",
    COMPLAINT: "шағым",
  },
  statuses: {
    NEW: "жаңа",
    PUBLISHED: "көрсетілген",
    HIDDEN: "жасырылған",
    RESOLVED: "қаралған",
  },
  sort: {
    createdAt: "пікір күні",
    rating: "бағасы",
  },
  filter: {
    type: "түрі",
    rating: "бағасы",
    anyRating: "кез келген",
  },
  actions: {
    publish: "сайтта көрсету",
    hide: "сайттан жасыру",
    resolve: "қаралған деп белгілеу",
    reviewsOnly: "тек пікірлер",
    exceptReviews: "пікірлерден басқасы",
  },

  reviewColumn: "пікір",
  ratingOnly: "сатып алушы тек баға қойды",
  contact: "байланыс",
  contactHint: "ол сайтта көрінбейді",
  contactReplyHint: "тек осында жауап беруге болады",
  noContact: "сатып алушы байланыс қалдырмады, жауап беру мүмкін емес",
  onSite: "сайтта",
  onSiteHint: "тек көрсетілген пікірлер көрінеді",
  onSiteOffHint: "қазір сайттағы пікірлер жасырылған, оларды баптаулардағы «Пікірлер» қойындысында қосуға болады",
  privateHint: "сайтқа шықпайды, тек сіз көресіз",
  reply: "жауап",
  replyHint: "міндетті емес, ол пікірдің астында көрінеді",
  replyPlaceholder: "бөліскеніңізге рақмет",
  saved: "өзгерістер сақталды",

  errors: {
    REVIEW_NOT_FOUND: "жазба табылмады, ол жойылған болуы мүмкін",
    REVIEW_STATUS_NOT_ALLOWED: "сайтта тек пікірді көрсетуге болады",
  },
};
