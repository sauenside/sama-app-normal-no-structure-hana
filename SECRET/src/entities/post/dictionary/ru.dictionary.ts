import type { Nouns } from "@/shared/config/dictionary";

const nouns: Nouns = {
  nominative: { one: "публикация", few: "публикации", other: "публикаций" },
  accusative: { one: "публикацию", few: "публикации", other: "публикаций" },
};

export const ru = {
  nouns,
  total: "публикаций",
  empty: {
    title: "публикаций пока нет",
    text: "создайте первую: новость или рассказ о вещи с QR-кодом",
  },
  create: "создать публикацию",
  created: "публикация {name} создана",
  searchPlaceholder: "поиск по заголовку",

  tabs: {
    pictures: "фото",
  },
  sort: {
    publishedAt: "дата публикации",
    title: "заголовок",
  },

  place: "где видна",
  places: {
    listed: "в новостях",
    unlisted: "по ссылке",
  },
  scheduled: "выйдет {date}",

  title: "заголовок",
  noTitle: "нет заголовка",
  untitled: "без заголовка",
  titlePlaceholder: "например, кофемашина 1961 года",
  content: "текст",
  contentPlaceholder: "расскажите всё, что хотите, абзацы сохранятся",
  slugHint: "часть ссылки на публикацию, собирается из заголовка на языке по умолчанию, на QR-код не влияет",
  pictureHint: "горизонтальная от 1200 px",

  showHint: "если выключить, публикация не откроется даже по ссылке и QR-коду",
  showInNews: "показывать в новостях",
  showInNewsHint: "если выключить, публикацию откроют только по ссылке или QR-коду",
  publishedAt: "дата публикации",
  publishedAtHint: "по ней стоят новости, а с будущей датой новость появится сама",

  rules: {
    title: "введите заголовок хотя бы на одном языке",
    pictures: "фото не найдено или не загрузилось, загрузите его заново",
  },
  errors: {
    POST_NOT_FOUND: "публикация не найдена, возможно, её уже удалили",
    POST_SLUG_TAKEN: "этот адрес уже занят другой публикацией",
  },
};

export type PostDictionary = typeof ru;
