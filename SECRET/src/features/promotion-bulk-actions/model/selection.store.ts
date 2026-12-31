import type { PromotionListItem } from "@/entities/promotion";
import { pick } from "@/shared/lib/collections";
import { localizedKeys } from "@/shared/lib/localized";
import { createSelectionStore } from "@/shared/lib/stores";

const SELECTED_KEYS = ["id", ...localizedKeys("name")] as const satisfies readonly (keyof PromotionListItem)[];

export type SelectedPromotion = Pick<PromotionListItem, (typeof SELECTED_KEYS)[number]>;

export const usePromotionSelection = createSelectionStore<SelectedPromotion>();

export const toSelectedPromotion = (promotion: SelectedPromotion): SelectedPromotion => pick(promotion, SELECTED_KEYS);
