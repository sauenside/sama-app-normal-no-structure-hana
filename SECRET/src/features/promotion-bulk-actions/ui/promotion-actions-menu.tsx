import { promotionDictionary, useBulkDeletePromotions, useBulkUpdatePromotions } from "@/entities/promotion";
import { displayName } from "@/shared/lib/localized";
import { useVisibilityActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { usePromotionSelection, type SelectedPromotion } from "../model/selection.store";

export const PromotionActionsMenu = createResourceActionsMenu<SelectedPromotion>({
  useSelection: usePromotionSelection,
  useBulkUpdate: useBulkUpdatePromotions,
  useBulkDelete: useBulkDeletePromotions,
  useBulkActions: useVisibilityActions,
  getLabel: displayName,
  dictionary: promotionDictionary,
});
