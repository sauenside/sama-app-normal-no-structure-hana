import type { LabelFilters } from "@/entities/label";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { useDisplayFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const useLabelFilterSections: UseFilterSections<LabelFilters> = () => {
  const common = useDictionary(commonDictionary);
  const statusOptions = useDisplayFilterOptions();

  return [{ key: "status", title: common.fields.status, options: statusOptions }];
};
