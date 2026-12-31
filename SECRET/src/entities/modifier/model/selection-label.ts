import type { Locale } from "@/shared/config/locale";
import { fillText } from "@/shared/lib/formatters";
import { modifierDictionary } from "../dictionary/modifier.dictionary";
import type { Modifier } from "./schemas";

// Правило выбора одной строкой: «обязательно, 1», «до 3», «сколько угодно»
export const selectionLabel = (
  { isRequired, maxSelect }: Pick<Modifier, "isRequired" | "maxSelect">,
  locale: Locale,
) => {
  const { limits, selection } = modifierDictionary[locale];

  const getLimit = () => {
    if (maxSelect === null) return limits.unlimited;
    return isRequired && maxSelect === 1 ? String(maxSelect) : fillText(selection.upTo, { count: maxSelect });
  };

  return isRequired ? fillText(selection.required, { limit: getLimit() }) : getLimit();
};
