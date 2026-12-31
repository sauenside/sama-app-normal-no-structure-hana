import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { Dropdown, MenuItem, MenuScroll, MenuSeparator } from "@/shared/ui/overlays/dropdown";
import { useLabelOptions } from "../api/label.queries";
import { labelDictionary } from "../dictionary/label.dictionary";
import { LabelBadge } from "./label-badge";

type CardLabelPickerProps = {
  value: string | null;
  // Выбирать можно только из меток самого продукта
  labelIds: string[];
  onChange: (labelId: string | null) => void;
};

// Одна метка для карточки или ни одной
export const CardLabelPicker = ({ value, labelIds, onChange }: CardLabelPickerProps) => {
  const locale = useLocale();
  const { picker } = useDictionary(labelDictionary);
  const { visibility } = useDictionary(commonDictionary);
  const { data: labels = [] } = useLabelOptions();
  const options = labels.filter(({ id }) => labelIds.includes(id));
  const selected = options.find(({ id }) => id === value);

  return (
    <Dropdown label={selected ? displayName(selected, locale) : picker.noneOnCard} variant="block">
      {(close) => {
        const select = (labelId: string | null) => {
          onChange(labelId);
          close();
        };

        return (
          <>
            <MenuItem checked={!selected} onClick={() => select(null)}>
              {picker.noneOnCard}
            </MenuItem>
            <MenuSeparator />
            <MenuScroll>
              {options.map((label) => (
                <MenuItem
                  key={label.id}
                  checked={label.id === value}
                  hint={label.isEnabled ? undefined : visibility.hidden}
                  onClick={() => select(label.id)}
                >
                  <LabelBadge label={label} />
                </MenuItem>
              ))}
            </MenuScroll>
          </>
        );
      }}
    </Dropdown>
  );
};
