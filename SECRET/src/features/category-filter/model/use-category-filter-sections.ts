import { categoryDictionary, useCategoryRoots, type CategoryFilters } from "@/entities/category";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { useVisibilityFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const useCategoryFilterSections: UseFilterSections<CategoryFilters> = () => {
  const locale = useLocale();
  const dictionary = useDictionary(categoryDictionary);
  const common = useDictionary(commonDictionary);
  const statusOptions = useVisibilityFilterOptions();
  const { data: roots = [] } = useCategoryRoots();

  return [
    { key: "status", title: common.fields.status, options: statusOptions },
    {
      key: "parentId",
      title: dictionary.parent,
      options: [
        { value: "all", label: dictionary.filter.allLevels },
        { value: "root", label: dictionary.filter.rootsOnly },
        ...roots.map((root) => ({ value: root.id, label: displayName(root, locale), icon: root.emoji ?? "" })),
      ],
      scrollAfter: 2,
    },
    {
      key: "mediaType",
      title: common.tabs.appearance,
      options: [
        { value: "all", label: dictionary.filter.anyMedia },
        { value: "EMOJI", label: common.fields.emoji },
        { value: "PICTURE", label: common.fields.picture },
        { value: "NONE", label: dictionary.filter.noMedia },
      ],
    },
    {
      key: "products",
      title: common.pages.products,
      options: [
        { value: "all", label: common.all },
        { value: "filled", label: dictionary.filter.withProducts },
        { value: "empty", label: dictionary.filter.withoutProducts },
      ],
    },
  ];
};
