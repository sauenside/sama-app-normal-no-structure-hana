import { DISCOUNT_TYPES, PROMOTION_PHASES, promotionDictionary, type PromotionFilters } from "@/entities/promotion";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { useVisibilityFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const usePromotionFilterSections: UseFilterSections<PromotionFilters> = () => {
  const dictionary = useDictionary(promotionDictionary);
  const common = useDictionary(commonDictionary);
  const statusOptions = useVisibilityFilterOptions();

  return [
    { key: "status", title: common.fields.status, options: statusOptions },
    {
      key: "phase",
      title: dictionary.period,
      options: [
        { value: "all", label: dictionary.filter.anyPhase },
        ...PROMOTION_PHASES.map((phase) => ({ value: phase, label: dictionary.phases[phase] })),
      ],
    },
    {
      key: "discountType",
      title: dictionary.discount,
      options: [
        { value: "all", label: dictionary.filter.anyDiscount },
        ...DISCOUNT_TYPES.map((type) => ({ value: type, label: dictionary.discountTypes[type] })),
      ],
    },
  ];
};
