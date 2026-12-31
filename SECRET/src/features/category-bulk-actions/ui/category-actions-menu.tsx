import { FolderPlus } from "lucide-react";
import {
  canHaveChildren,
  categoryDictionary,
  useBulkDeleteCategories,
  useBulkUpdateCategories,
} from "@/entities/category";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { MenuItem } from "@/shared/ui/overlays/dropdown";
import { useVisibilityActions, createResourceActionsMenu } from "@/shared/ui/resource-kit";
import { isDeletable, useCategorySelection, type SelectedCategory } from "../model/selection.store";

type CategoryActionsProps = {
  // Открытие формы — другая фича, поэтому действие приходит снаружи
  onAddChild: (parentId: string) => void;
};

type AddSubcategoryItemProps = CategoryActionsProps & {
  single: SelectedCategory | undefined;
  close: () => void;
};

// Своё у категорий: подкатегорию можно добавить только в одну корневую
const AddSubcategoryItem = ({ single, close, onAddChild }: AddSubcategoryItemProps) => {
  const dictionary = useDictionary(categoryDictionary);
  const isAllowed = !!single && canHaveChildren(single);

  return (
    <MenuItem
      icon={<FolderPlus size={ICON_SIZE.small} />}
      disabled={!isAllowed}
      hint={isAllowed ? undefined : dictionary.singleRootOnly}
      onClick={() => {
        if (single) onAddChild(single.id);
        close();
      }}
    >
      {dictionary.addSubcategory}
    </MenuItem>
  );
};

export const CategoryActionsMenu = createResourceActionsMenu<SelectedCategory, CategoryActionsProps>({
  useSelection: useCategorySelection,
  useBulkUpdate: useBulkUpdateCategories,
  useBulkDelete: useBulkDeleteCategories,
  deleteGuard: { isDeletable },
  useBulkActions: useVisibilityActions,
  getLabel: displayName,
  dictionary: categoryDictionary,
  renderExtraItems: ({ single, close }, { onAddChild }) => (
    <AddSubcategoryItem single={single} close={close} onAddChild={onAddChild} />
  ),
});
