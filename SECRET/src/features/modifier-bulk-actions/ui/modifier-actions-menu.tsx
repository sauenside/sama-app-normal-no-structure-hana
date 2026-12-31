import { modifierDictionary, useBulkDeleteModifiers, useBulkUpdateModifiers } from "@/entities/modifier";
import { displayName } from "@/shared/lib/localized";
import { useVisibilityActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useModifierSelection, type SelectedModifier } from "../model/selection.store";

export const ModifierActionsMenu = createResourceActionsMenu<SelectedModifier>({
  useSelection: useModifierSelection,
  useBulkUpdate: useBulkUpdateModifiers,
  useBulkDelete: useBulkDeleteModifiers,
  useBulkActions: useVisibilityActions,
  getLabel: displayName,
  dictionary: modifierDictionary,
});
