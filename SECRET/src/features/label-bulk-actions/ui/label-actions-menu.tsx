import { labelDictionary, useBulkDeleteLabels, useBulkUpdateLabels } from "@/entities/label";
import { displayName } from "@/shared/lib/localized";
import { useDisplayActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useLabelSelection, type SelectedLabel } from "../model/selection.store";

export const LabelActionsMenu = createResourceActionsMenu<SelectedLabel>({
  useSelection: useLabelSelection,
  useBulkUpdate: useBulkUpdateLabels,
  useBulkDelete: useBulkDeleteLabels,
  useBulkActions: useDisplayActions,
  getLabel: displayName,
  dictionary: labelDictionary,
});
