import { componentDictionary, useBulkDeleteComponents, useBulkUpdateComponents } from "@/entities/component";
import { displayName } from "@/shared/lib/localized";
import { useDisplayActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useComponentSelection, type SelectedComponent } from "../model/selection.store";

export const ComponentActionsMenu = createResourceActionsMenu<SelectedComponent>({
  useSelection: useComponentSelection,
  useBulkUpdate: useBulkUpdateComponents,
  useBulkDelete: useBulkDeleteComponents,
  useBulkActions: useDisplayActions,
  deleteGuard: { isDeletable: (component) => component.modifiers.length === 0 },
  getLabel: displayName,
  dictionary: componentDictionary,
});
