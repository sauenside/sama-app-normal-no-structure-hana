// Модель
export {
  LINK_TYPES,
  WEEKDAYS,
  type Business,
  type BusinessInput,
  type LinkType,
} from "./model/schemas";
export { LINK_LABEL } from "./model/business.config";

// Тексты на трёх языках
export { businessDictionary } from "./dictionary/business.dictionary";

// API
export * from "./api";
