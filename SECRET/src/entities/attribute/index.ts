// Модель
export {
  attributeTypeSchema,
  type Attribute,
  type AttributeInput,
  type AttributeListItem,
  type AttributeOption,
  type AttributeType,
  type AttributeValue,
} from "./model/schemas";
export { hasValues } from "./model/has-values";
export { valuesCountLabel } from "./model/values-count-label";

// Тексты на трёх языках
export { attributeDictionary } from "./dictionary/attribute.dictionary";

// API
export * from "./api";

// UI
export { AttributeValuePicker } from "./ui/attribute-value-picker";
