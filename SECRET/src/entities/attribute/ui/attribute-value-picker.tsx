import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { toggleInOrder } from "@/shared/lib/collections";
import { displayName, searchText } from "@/shared/lib/localized";
import { Dropdown, MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import { ColorDot, ColorDots } from "@/shared/ui/primitives/color-dot";
import type { AttributeOption } from "../model/schemas";
import { attributeDictionary } from "../dictionary/attribute.dictionary";

// Больше кружков рядом с названиями не помещается
const DOTS_MAX = 5;

type AttributeValuePickerProps = {
  attribute: AttributeOption;
  // id выбранных значений, в порядке самого атрибута
  value: string[];
  onChange: (valueIds: string[]) => void;
};

// Выбор нескольких значений атрибута. Меню не закрывается: обычно отмечают сразу несколько
export const AttributeValuePicker = ({ attribute, value, onChange }: AttributeValuePickerProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(attributeDictionary);
  const common = useDictionary(commonDictionary);
  const { values } = attribute;
  const allIds = values.map(({ id }) => id);
  const selected = values.filter(({ id }) => value.includes(id));
  const colors = selected.flatMap(({ id, color }) => (color ? [{ id, color }] : []));

  return (
    <Dropdown
      label={selected.map((item) => displayName(item, locale)).join(", ") || common.unset}
      icon={
        colors.length > 0 && (
          <ColorDots>
            {colors.slice(0, DOTS_MAX).map(({ id, color }) => (
              <ColorDot key={id} color={color} />
            ))}
          </ColorDots>
        )
      }
      variant="block"
    >
      {() => (
        <MenuOptions options={values} getText={searchText} placeholder={dictionary.findValue}>
          {(item) => (
            <MenuItem
              key={item.id}
              checked={value.includes(item.id)}
              onClick={() => onChange(toggleInOrder(allIds, value, item.id))}
            >
              {item.color && <ColorDot color={item.color} />}
              {displayName(item, locale)}
            </MenuItem>
          )}
        </MenuOptions>
      )}
    </Dropdown>
  );
};
