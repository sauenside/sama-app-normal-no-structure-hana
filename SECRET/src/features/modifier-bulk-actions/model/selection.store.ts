import type { ModifierListItem } from "@/entities/modifier";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", ...localizedKeys("name")] as const satisfies readonly (keyof ModifierListItem)[];

export type SelectedModifier = Pick<ModifierListItem, (typeof SELECTED_KEYS)[number]>;

export const useModifierSelection = createSelectionStore<SelectedModifier>();

export const toSelectedModifier = (modifier: SelectedModifier): SelectedModifier => pick(modifier, SELECTED_KEYS);
