// Модель
export type { Post, PostInput, PostListItem } from "./model/schemas";
export { POST_PLACES } from "./model/post.config";
export { displayTitle } from "./model/display-title";

// Тексты на трёх языках
export { postDictionary } from "./dictionary/post.dictionary";

// API
export * from "./api";
