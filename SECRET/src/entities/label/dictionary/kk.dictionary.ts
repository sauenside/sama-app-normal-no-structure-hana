import type { LabelDictionary } from "./ru.dictionary";

export const kk: LabelDictionary = {
  nouns: {
    nominative: { other: "белгі" },
    accusative: { other: "белгіні" },
  },
  total: "белгі",
  empty: {
    title: "белгілер әлі жоқ",
    text: "біріншісін құрыңыз, мысалы «жаңа» немесе «хит»",
  },
  create: "белгі құру",
  created: "{name} белгісі құрылды",
  searchPlaceholder: "атауы бойынша іздеу",

  namePlaceholder: "мысалы, жаңа",
  preview: "сатып алушы қалай көреді",
  color: "фон түсі",
  emojiHint: "таңдамауға болады, қайта басу эмодзиді алып тастайды",
  showHint: "өшірсеңіз, белгі барлық өнімнен жоғалады",

  picker: {
    none: "белгісіз",
    noneOnCard: "белгісіз",
    search: "белгіні табу",
    empty: "белгілер әлі жоқ, оларды «Белгілер» бөлімінде құрыңыз",
  },

  rules: {
    color: "басқа түсті таңдаңыз",
    emoji: "басқа эмодзиді таңдаңыз",
  },
  errors: {
    LABEL_NOT_FOUND: "белгі табылмады, ол жойылған болуы мүмкін",
  },
};
