import { businessDictionary, useBulkDeleteBusinesses, useBulkUpdateBusinesses } from "@/entities/business";
import { displayName } from "@/shared/lib/localized";
import { useDisplayActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useBusinessSelection, type SelectedBusiness } from "../model/selection.store";

export const BusinessActionsMenu = createResourceActionsMenu<SelectedBusiness>({
  useSelection: useBusinessSelection,
  useBulkUpdate: useBulkUpdateBusinesses,
  useBulkDelete: useBulkDeleteBusinesses,
  deleteGuard: { isDeletable: ({ isDefault }) => !isDefault },
  useBulkActions: useDisplayActions,
  getLabel: displayName,
  dictionary: businessDictionary,
});
