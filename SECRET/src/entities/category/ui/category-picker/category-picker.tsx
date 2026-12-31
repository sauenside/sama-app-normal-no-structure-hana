import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import { useCategoryOptions } from "../../api/category.queries";
import { categoryPathLabel, isCategoryVisible } from "../../model/tree";
import { categoryDictionary } from "../../dictionary/category.dictionary";

type CategoryPickerProps = {
  // Пустая строка — ещё не выбрана
  value: string;
  onChange: (categoryId: string) => void;
  invalid?: boolean;
};

// Выбор одной категории или подкатегории, обязательный
export const CategoryPicker = ({ value, onChange, invalid }: CategoryPickerProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(categoryDictionary);
  const common = useDictionary(commonDictionary);
  const { data: options = [] } = useCategoryOptions();
  const selected = options.find((option) => option.id === value);

  return (
    <Dropdown
      label={selected ? categoryPathLabel(selected, locale) : dictionary.picker.label}
      icon={selected?.emoji}
      variant="block"
      invalid={invalid}
    >
      {(close) => (
        <MenuOptions
          options={options}
          getText={(option) => categoryPathLabel(option, locale)}
          placeholder={dictionary.picker.search}
          emptyText={dictionary.picker.empty}
        >
          {(option) => (
            <MenuItem
              key={option.id}
              checked={option.id === value}
              hint={isCategoryVisible(option) ? undefined : common.visibility.hidden}
              onClick={() => {
                onChange(option.id);
                close();
              }}
            >
              {option.emoji}
              {categoryPathLabel(option, locale)}
            </MenuItem>
          )}
        </MenuOptions>
      )}
    </Dropdown>
  );
};
