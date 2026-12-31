import type { Nouns } from "@/shared/config/dictionary";

const nouns: Nouns = {
  nominative: { one: "акция", few: "акции", other: "акций" },
  accusative: { one: "акцию", few: "акции", other: "акций" },
};

export const ru = {
  nouns,
  total: "акций",
  productsTotal: "продуктов",
  empty: {
    title: "акций пока нет",
    text: "создайте первую, например «кофе дня» со скидкой 10%",
  },
  create: "создать акцию",
  created: "акция {name} создана",
  searchPlaceholder: "поиск по названию и адресу",

  sort: {
    startsAt: "дата начала",
  },
  filter: {
    anyPhase: "любой",
    anyDiscount: "любая",
  },

  discount: "скидка",
  discountTypes: {
    PERCENT: "процент",
    AMOUNT: "сумма",
    NONE: "без скидки",
  },
  discountValue: "размер скидки",
  percentLabel: "размер, %",
  amountLabel: "размер, {sign}",
  percentPlaceholder: "например, 10",
  amountPlaceholder: "например, 500",

  period: "срок",
  phases: {
    scheduled: "запланирована",
    running: "идёт",
    ended: "завершена",
  },
  from: "с {date}",
  until: "до {date}",
  withoutEnd: "без срока окончания",
  startsAt: "начало",
  startsAtHint: "если не указать, начнётся сразу",
  endsAt: "окончание",
  endsAtHint: "если не указать, будет идти без срока",

  namePlaceholder: "например, кофе дня",
  descriptionPlaceholder: "условия акции простыми словами",
  slugHint: "часть ссылки на акцию, собирается из названия на языке по умолчанию, можно изменить",

  color: "цвет карточки",
  colorHint: "если не выбирать, сайт подберёт цвет сам, с картинкой он ложится под текст",
  chooseColor: "выбрать цвет",
  removeColor: "убрать цвет",
  removePicture: "убрать картинку",
  pictureHint: "горизонтальная от 1200 px",

  productsHint: "скидка уменьшает цену продукта, а доплаты за модификаторы остаются прежними",
  productsInPromotion: "продуктов в акции",

  rules: {
    percent: "целое число от 1 до {count}",
    amount: "целое число от 1, не длиннее {count} цифр",
    period: "должно быть позже начала",
    color: "выберите другой цвет",
    products: "продукт не найден, возможно, его уже удалили",
  },
  errors: {
    PROMOTION_NOT_FOUND: "акция не найдена, возможно, её уже удалили",
    PROMOTION_SLUG_TAKEN: "этот адрес уже занят другой акцией",
  },
};

export type PromotionDictionary = typeof ru;
