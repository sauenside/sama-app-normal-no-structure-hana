import { attributeDictionary, attributeTypeSchema, type AttributeFilters } from "@/entities/attribute";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { useDisplayFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const useAttributeFilterSections: UseFilterSections<AttributeFilters> = () => {
  const dictionary = useDictionary(attributeDictionary);
  const common = useDictionary(commonDictionary);
  const statusOptions = useDisplayFilterOptions();

  return [
    { key: "status", title: common.fields.status, options: statusOptions },
    {
      key: "type",
      title: dictionary.filter.type,
      options: [
        { value: "all", label: dictionary.filter.any },
        ...attributeTypeSchema.options.map((type) => ({ value: type, label: dictionary.types[type] })),
      ],
    },
    {
      key: "filterable",
      title: dictionary.filter.filterable,
      options: [
        { value: "all", label: dictionary.filter.anyFilterable },
        { value: "yes", label: dictionary.filter.inFilter },
        { value: "no", label: dictionary.filter.notInFilter },
      ],
    },
  ];
};
