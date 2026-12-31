import { PackageCheck, PackageX } from "lucide-react";
import { productDictionary, useBulkDeleteProducts, useBulkUpdateProducts } from "@/entities/product";
import { useDictionary } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { useCatalogActions, createResourceActionsMenu, type BulkAction } from "@/shared/ui/resource-kit";
import { useProductSelection, type SelectedProduct } from "../model/selection.store";

const useProductActions = (): BulkAction[] => {
  const { actions, statuses } = useDictionary(productDictionary);

  return [
    ...useCatalogActions(),
    {
      label: actions.markAvailable,
      doneLabel: statuses.available,
      icon: PackageCheck,
      patch: { isActive: true },
    },
    {
      label: actions.markUnavailable,
      doneLabel: statuses.unavailable,
      icon: PackageX,
      patch: { isActive: false },
    },
  ];
};

export const ProductActionsMenu = createResourceActionsMenu<SelectedProduct>({
  useSelection: useProductSelection,
  useBulkUpdate: useBulkUpdateProducts,
  useBulkDelete: useBulkDeleteProducts,
  useBulkActions: useProductActions,
  getLabel: displayName,
  dictionary: productDictionary,
});
