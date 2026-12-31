import { categoryPathLabel, useCategoryOptions } from "@/entities/category";
import { productDictionary, type ProductFilters } from "@/entities/product";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { useVisibilityFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const useProductFilterSections: UseFilterSections<ProductFilters> = () => {
  const locale = useLocale();
  const dictionary = useDictionary(productDictionary);
  const common = useDictionary(commonDictionary);
  const statusOptions = useVisibilityFilterOptions(dictionary.statuses);
  const { data: categories = [] } = useCategoryOptions();

  return [
    { key: "status", title: common.fields.status, options: statusOptions },
    {
      key: "categoryId",
      title: dictionary.category,
      options: [
        { value: "all", label: dictionary.filter.allCategories },
        ...categories.map((category) => ({
          value: category.id,
          label: categoryPathLabel(category, locale),
          icon: category.emoji ?? "",
        })),
      ],
      scrollAfter: 1,
    },
  ];
};
