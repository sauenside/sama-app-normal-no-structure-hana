import type { Label } from "@/entities/label";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", ...localizedKeys("name")] as const satisfies readonly (keyof Label)[];

export type SelectedLabel = Pick<Label, (typeof SELECTED_KEYS)[number]>;

export const useLabelSelection = createSelectionStore<SelectedLabel>();

export const toSelectedLabel = (label: SelectedLabel): SelectedLabel => pick(label, SELECTED_KEYS);
