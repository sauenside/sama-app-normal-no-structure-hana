import type { PostDictionary } from "./ru.dictionary";

export const en: PostDictionary = {
  nouns: {
    nominative: { one: "post", other: "posts" },
    accusative: { one: "post", other: "posts" },
  },
  total: "posts",
  empty: {
    title: "no posts yet",
    text: "create the first one: news or a story about an item with a QR code",
  },
  create: "create post",
  created: "post {name} created",
  searchPlaceholder: "search by title",

  tabs: {
    pictures: "photos",
  },
  sort: {
    publishedAt: "publication date",
    title: "title",
  },

  place: "where it is visible",
  places: {
    listed: "in the news",
    unlisted: "by link",
  },
  scheduled: "goes live {date}",

  title: "title",
  noTitle: "no title",
  untitled: "untitled",
  titlePlaceholder: "for example, a coffee machine from 1961",
  content: "text",
  contentPlaceholder: "write anything you like, paragraphs are kept",
  slugHint: "part of the post link, built from the title in the default language, does not affect the QR code",
  pictureHint: "horizontal, from 1200 px",

  showHint: "if turned off, the post will not open even by link or QR code",
  showInNews: "show in the news",
  showInNewsHint: "if turned off, the post opens only by link or QR code",
  publishedAt: "publication date",
  publishedAtHint: "news is sorted by it, and with a future date the news appears by itself",

  rules: {
    title: "enter a title in at least one language",
    pictures: "a photo was not found or did not upload, upload it again",
  },
  errors: {
    POST_NOT_FOUND: "post not found, it may have been deleted",
    POST_SLUG_TAKEN: "this address is already used by another post",
  },
};
