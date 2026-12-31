import type { PromotionDictionary } from "./ru.dictionary";

export const en: PromotionDictionary = {
  nouns: {
    nominative: { one: "promotion", other: "promotions" },
    accusative: { one: "promotion", other: "promotions" },
  },
  total: "promotions",
  productsTotal: "products",
  empty: {
    title: "no promotions yet",
    text: "create the first one, for example «coffee of the day» with a 10% discount",
  },
  create: "create promotion",
  created: "promotion {name} created",
  searchPlaceholder: "search by name and address",

  sort: {
    startsAt: "start date",
  },
  filter: {
    anyPhase: "any",
    anyDiscount: "any",
  },

  discount: "discount",
  discountTypes: {
    PERCENT: "percentage",
    AMOUNT: "amount",
    NONE: "no discount",
  },
  discountValue: "discount size",
  percentLabel: "size, %",
  amountLabel: "size, {sign}",
  percentPlaceholder: "for example, 10",
  amountPlaceholder: "for example, 500",

  period: "period",
  phases: {
    scheduled: "scheduled",
    running: "running",
    ended: "ended",
  },
  from: "from {date}",
  until: "until {date}",
  withoutEnd: "no end date",
  startsAt: "start",
  startsAtHint: "if empty, it starts right away",
  endsAt: "end",
  endsAtHint: "if empty, it runs without an end date",

  namePlaceholder: "for example, coffee of the day",
  descriptionPlaceholder: "promotion terms in simple words",
  slugHint: "part of the promotion link, built from the name in the default language, can be changed",

  color: "card color",
  colorHint: "if not chosen, the site picks a color itself, with a picture it goes under the text",
  chooseColor: "choose color",
  removeColor: "remove color",
  removePicture: "remove picture",
  pictureHint: "horizontal, from 1200 px",

  productsHint: "the discount lowers the product price, modifier surcharges stay the same",
  productsInPromotion: "products in the promotion",

  rules: {
    percent: "a whole number from 1 to {count}",
    amount: "a whole number from 1, no more than {count} digits",
    period: "must be later than the start",
    color: "choose another color",
    products: "product not found, it may have been deleted",
  },
  errors: {
    PROMOTION_NOT_FOUND: "promotion not found, it may have been deleted",
    PROMOTION_SLUG_TAKEN: "this address is already used by another promotion",
  },
};
