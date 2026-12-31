import type { AttributeListItem } from "@/entities/attribute";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", ...localizedKeys("name")] as const satisfies readonly (keyof AttributeListItem)[];

export type SelectedAttribute = Pick<AttributeListItem, (typeof SELECTED_KEYS)[number]>;

export const useAttributeSelection = createSelectionStore<SelectedAttribute>();

export const toSelectedAttribute = (attribute: SelectedAttribute): SelectedAttribute => pick(attribute, SELECTED_KEYS);
