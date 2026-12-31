// Публичный вход только для сущности category.
// Так FSD разрешает сущностям ссылаться друг на друга, не нарушая изоляцию
export { appearanceInputShape, appearanceShape, type Appearance, type MediaType } from "../model/schemas";
export { AppearanceThumb } from "../ui/appearance-thumb";
