import { EMPLOYMENT_TYPES, vacancyDictionary, type VacancyFilters } from "@/entities/vacancy";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { useDisplayFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const useVacancyFilterSections: UseFilterSections<VacancyFilters> = () => {
  const dictionary = useDictionary(vacancyDictionary);
  const common = useDictionary(commonDictionary);
  const statusOptions = useDisplayFilterOptions();

  return [
    { key: "status", title: common.fields.status, options: statusOptions },
    {
      key: "employmentType",
      title: dictionary.employmentType,
      options: [
        { value: "all", label: dictionary.anyEmploymentType },
        ...EMPLOYMENT_TYPES.map((type) => ({ value: type, label: dictionary.employmentTypes[type] })),
      ],
    },
  ];
};
