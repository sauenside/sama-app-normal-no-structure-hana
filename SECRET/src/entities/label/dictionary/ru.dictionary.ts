import type { Nouns } from "@/shared/config/dictionary";

const nouns: Nouns = {
  nominative: { one: "метка", few: "метки", other: "меток" },
  accusative: { one: "метку", few: "метки", other: "меток" },
};

export const ru = {
  nouns,
  total: "меток",
  empty: {
    title: "меток пока нет",
    text: "создайте первую, например «новинка» или «хит»",
  },
  create: "создать метку",
  created: "метка {name} создана",
  searchPlaceholder: "поиск по названию",

  namePlaceholder: "например, новинка",
  preview: "как увидит покупатель",
  color: "цвет фона",
  emojiHint: "можно не выбирать, повторное нажатие убирает эмодзи",
  showHint: "если выключить, метка исчезнет со всех продуктов",

  picker: {
    none: "без меток",
    noneOnCard: "без метки",
    search: "найти метку",
    empty: "меток пока нет, создайте их в разделе «Метки»",
  },

  rules: {
    // Палитра и выбор эмодзи ошибиться не дают, эти поля может отклонить только сервер
    color: "выберите другой цвет",
    emoji: "выберите другой эмодзи",
  },
  errors: {
    LABEL_NOT_FOUND: "метка не найдена, возможно, её уже удалили",
  },
};

export type LabelDictionary = typeof ru;
