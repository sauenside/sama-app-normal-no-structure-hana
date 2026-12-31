import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { componentDictionary } from "../dictionary/component.dictionary";
import type { Component } from "./schemas";

// Чем компонент отличается от обычного: «аллерген, скрыт»; ничем — пустая строка
export const componentMarksLabel = (
  { isAllergen, isEnabled }: Pick<Component, "isAllergen" | "isEnabled">,
  locale: Locale,
) =>
  [isAllergen && componentDictionary[locale].allergen, !isEnabled && commonDictionary[locale].display.hidden]
    .filter(Boolean)
    .join(", ");
