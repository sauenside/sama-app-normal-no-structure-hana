import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { toggleInOrder } from "@/shared/lib/collections";
import { displayName, searchText } from "@/shared/lib/localized";
import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import { useLabelOptions } from "../api/label.queries";
import { labelDictionary } from "../dictionary/label.dictionary";
import { LabelBadge } from "./label-badge";

type LabelPickerProps = {
  // id выбранных меток, в порядке раздела меток
  value: string[];
  onChange: (labelIds: string[]) => void;
  // Сколько меток можно выбрать
  max: number;
  invalid?: boolean;
};

// Выбор нескольких меток, необязательный. Меню не закрывается: можно отметить сразу несколько
export const LabelPicker = ({ value, onChange, max, invalid }: LabelPickerProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(labelDictionary);
  const common = useDictionary(commonDictionary);
  const { data: options = [] } = useLabelOptions();
  const allIds = options.map(({ id }) => id);
  const selected = options.filter(({ id }) => value.includes(id));

  return (
    <Dropdown
      label={selected.map((label) => displayName(label, locale)).join(", ") || dictionary.picker.none}
      variant="block"
      invalid={invalid}
    >
      {() => (
        <MenuOptions
          options={options}
          getText={searchText}
          placeholder={dictionary.picker.search}
          emptyText={dictionary.picker.empty}
        >
          {(label) => {
            const isSelected = value.includes(label.id);

            return (
              <MenuItem
                key={label.id}
                checked={isSelected}
                hint={label.isEnabled ? undefined : common.visibility.hidden}
                disabled={!isSelected && value.length >= max}
                onClick={() => onChange(toggleInOrder(allIds, value, label.id))}
              >
                <LabelBadge label={label} />
              </MenuItem>
            );
          }}
        </MenuOptions>
      )}
    </Dropdown>
  );
};
