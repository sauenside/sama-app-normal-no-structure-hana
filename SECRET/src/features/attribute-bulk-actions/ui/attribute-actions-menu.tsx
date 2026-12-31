import { attributeDictionary, useBulkDeleteAttributes, useBulkUpdateAttributes } from "@/entities/attribute";
import { displayName } from "@/shared/lib/localized";
import { useDisplayActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useAttributeSelection, type SelectedAttribute } from "../model/selection.store";

export const AttributeActionsMenu = createResourceActionsMenu<SelectedAttribute>({
  useSelection: useAttributeSelection,
  useBulkUpdate: useBulkUpdateAttributes,
  useBulkDelete: useBulkDeleteAttributes,
  useBulkActions: useDisplayActions,
  getLabel: displayName,
  dictionary: attributeDictionary,
});
