import { componentDictionary, type ComponentFilters } from "@/entities/component";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { useDisplayFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const useComponentFilterSections: UseFilterSections<ComponentFilters> = () => {
  const dictionary = useDictionary(componentDictionary);
  const common = useDictionary(commonDictionary);
  const statusOptions = useDisplayFilterOptions();

  return [
    { key: "status", title: common.fields.status, options: statusOptions },
    {
      key: "allergen",
      title: dictionary.allergen,
      options: [
        { value: "all", label: dictionary.filter.any },
        { value: "yes", label: dictionary.filter.allergensOnly },
        { value: "no", label: dictionary.filter.withoutAllergens },
      ],
    },
  ];
};
