// Модель
export type { Component, ComponentInput, ComponentOption } from "./model/schemas";
export { componentMarksLabel } from "./model/component-marks-label";

// Тексты на трёх языках
export { componentDictionary } from "./dictionary/component.dictionary";

// API
export * from "./api";

// UI
export { ComponentMedia } from "./ui/component-media";
export { ComponentMenu } from "./ui/component-menu";
export { ComponentPicker } from "./ui/component-picker";
