// Модель
export type { Label, LabelInput } from "./model/schemas";

// Тексты на трёх языках
export { labelDictionary } from "./dictionary/label.dictionary";

// API
export * from "./api";

// UI
export { CardLabelPicker } from "./ui/card-label-picker";
export { LabelBadge } from "./ui/label-badge";
export { LabelPicker } from "./ui/label-picker";
