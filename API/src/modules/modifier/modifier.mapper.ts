import type { Modifier } from "@/shared/database";

type ModifierRow = Modifier & { _count: { options: number } };

// Строка списка: вместо самих вариантов их число
export const toModifierListItem = ({ _count, ...modifier }: ModifierRow) => ({
  ...modifier,
  optionsCount: _count.options,
});
