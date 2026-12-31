import { REVIEW_STATUSES, REVIEW_TYPES, ReviewDot, reviewDictionary, type ReviewFilters } from "@/entities/review";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { countLabel } from "@/shared/lib/formatters";
import type { UseFilterSections } from "@/shared/ui/resource-kit";

const RATINGS = ["5", "4", "3", "2", "1"] as const;

// Одно описание и для меню фильтров, и для чипов над таблицей
export const useReviewFilterSections: UseFilterSections<ReviewFilters> = () => {
  const locale = useLocale();
  const dictionary = useDictionary(reviewDictionary);
  const common = useDictionary(commonDictionary);

  return [
    {
      key: "type",
      title: dictionary.filter.type,
      options: [
        { value: "all", label: common.all },
        ...REVIEW_TYPES.map((type) => ({ value: type, label: dictionary.types[type] })),
      ],
    },
    {
      key: "status",
      title: common.fields.status,
      options: [
        { value: "all", label: common.all },
        ...REVIEW_STATUSES.map((status) => ({
          value: status,
          label: dictionary.statuses[status],
          icon: <ReviewDot status={status} />,
        })),
      ],
    },
    {
      key: "rating",
      title: dictionary.filter.rating,
      options: [
        { value: "all", label: dictionary.filter.anyRating },
        ...RATINGS.map((rating) => ({
          value: rating,
          label: countLabel(Number(rating), dictionary.starNouns, locale),
        })),
      ],
    },
  ];
};
