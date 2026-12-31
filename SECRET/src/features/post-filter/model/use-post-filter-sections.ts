import { POST_PLACES, postDictionary, type PostFilters } from "@/entities/post";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { useDisplayFilterOptions, type UseFilterSections } from "@/shared/ui/resource-kit";

// Одно описание и для меню фильтров, и для чипов над таблицей
export const usePostFilterSections: UseFilterSections<PostFilters> = () => {
  const dictionary = useDictionary(postDictionary);
  const common = useDictionary(commonDictionary);
  const statusOptions = useDisplayFilterOptions();

  return [
    { key: "status", title: common.fields.status, options: statusOptions },
    {
      key: "place",
      title: dictionary.place,
      options: [
        { value: "all", label: common.all },
        ...POST_PLACES.map((place) => ({ value: place, label: dictionary.places[place] })),
      ],
    },
  ];
};
