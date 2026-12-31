import type { Business } from "@/entities/business";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", "isDefault", ...localizedKeys("name")] as const satisfies readonly (keyof Business)[];

export type SelectedBusiness = Pick<Business, (typeof SELECTED_KEYS)[number]>;

export const useBusinessSelection = createSelectionStore<SelectedBusiness>();

export const toSelectedBusiness = (business: SelectedBusiness): SelectedBusiness => pick(business, SELECTED_KEYS);
