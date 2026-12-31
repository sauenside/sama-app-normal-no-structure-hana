import { useBulkDeleteVacancies, useBulkUpdateVacancies, vacancyDictionary } from "@/entities/vacancy";
import { displayName } from "@/shared/lib/localized";
import { useDisplayActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { useVacancySelection, type SelectedVacancy } from "../model/selection.store";

export const VacancyActionsMenu = createResourceActionsMenu<SelectedVacancy>({
  useSelection: useVacancySelection,
  useBulkUpdate: useBulkUpdateVacancies,
  useBulkDelete: useBulkDeleteVacancies,
  useBulkActions: useDisplayActions,
  getLabel: displayName,
  dictionary: vacancyDictionary,
});
