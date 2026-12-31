import { categoryDictionary, type Category } from "@/entities/category";
import { useDictionary, useLocale } from "@/shared/i18n";
import { formatNumber } from "@/shared/lib/formatters";
import { RecordInfo } from "@/shared/ui/form/record-info";

export const InfoTab = ({ category }: { category: Category }) => {
  const locale = useLocale();
  const dictionary = useDictionary(categoryDictionary);

  return (
    <RecordInfo
      record={category}
      rows={[
        { label: dictionary.subcategoriesTotal, value: category.childrenCount },
        { label: dictionary.productsTotal, value: formatNumber(category.productsCount, locale) },
      ]}
    />
  );
};
