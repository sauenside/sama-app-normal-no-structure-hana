import type { Nouns } from "@/shared/config/dictionary";
import type { PluralForms } from "@/shared/lib/formatters";

// Среди выбранных бывают и жалобы, поэтому «запись», а не «отзыв»
const nouns: Nouns = {
  nominative: { one: "запись", few: "записи", other: "записей" },
  accusative: { one: "запись", few: "записи", other: "записей" },
};

const starNouns: PluralForms = { one: "звезда", few: "звезды", other: "звёзд" };

export const ru = {
  nouns,
  starNouns,
  total: "всего",
  averageRating: "средняя оценка",
  empty: {
    title: "отзывов пока нет",
    text: "они появятся здесь, когда покупатели напишут на сайте",
  },
  searchPlaceholder: "поиск по имени, тексту и контакту",

  types: {
    REVIEW: "отзыв",
    SUGGESTION: "предложение",
    COMPLAINT: "жалоба",
  },
  statuses: {
    NEW: "новое",
    PUBLISHED: "показано",
    HIDDEN: "скрыто",
    RESOLVED: "разобрано",
  },
  sort: {
    createdAt: "дата отзыва",
    rating: "оценка",
  },
  filter: {
    type: "тип",
    rating: "оценка",
    anyRating: "любая",
  },
  actions: {
    publish: "показать на сайте",
    hide: "скрыть с сайта",
    resolve: "в разобранное",
    reviewsOnly: "только отзывы",
    exceptReviews: "кроме отзывов",
  },

  reviewColumn: "отзыв",
  ratingOnly: "покупатель поставил только оценку",
  contact: "контакт",
  contactHint: "на сайте его не видно",
  contactReplyHint: "ответить можно только сюда",
  noContact: "покупатель не оставил контакт, ответить не получится",
  onSite: "на сайте",
  onSiteHint: "видны только показанные отзывы",
  onSiteOffHint: "сейчас отзывы на сайте скрыты, их включают в настройках во вкладке «Отзывы»",
  privateHint: "на сайт не попадает, видите только вы",
  reply: "ответ",
  replyHint: "необязательно, его увидят под отзывом",
  replyPlaceholder: "спасибо, что поделились",
  saved: "изменения сохранены",

  errors: {
    REVIEW_NOT_FOUND: "запись не найдена, возможно, её уже удалили",
    REVIEW_STATUS_NOT_ALLOWED: "на сайте можно показать только отзыв",
  },
};

export type ReviewDictionary = typeof ru;
