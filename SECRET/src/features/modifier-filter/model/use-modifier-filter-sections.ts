import { modifierDictionary, type ModifierFilters } from "@/entities/modifier";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { useVisibilityFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const useModifierFilterSections: UseFilterSections<ModifierFilters> = () => {
  const dictionary = useDictionary(modifierDictionary);
  const common = useDictionary(commonDictionary);
  const statusOptions = useVisibilityFilterOptions();

  return [
    { key: "status", title: common.fields.status, options: statusOptions },
    {
      key: "selection",
      title: dictionary.filter.selection,
      options: [
        { value: "all", label: dictionary.filter.any },
        { value: "required", label: dictionary.filter.required },
        { value: "optional", label: dictionary.filter.optional },
      ],
    },
  ];
};
