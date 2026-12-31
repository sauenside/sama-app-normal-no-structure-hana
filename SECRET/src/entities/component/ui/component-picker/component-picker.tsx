import { useDictionary, useLocale } from "@/shared/i18n";
import { nameWithNote } from "@/shared/lib/localized";
import { Dropdown, MenuItem, MenuSeparator } from "@/shared/ui/overlays/dropdown";
import { useComponentOptions } from "../../api/component.queries";
import type { ComponentOption } from "../../model/schemas";
import { ComponentMedia } from "../component-media";
import { ComponentMenu } from "../component-menu";
import { componentDictionary } from "../../dictionary/component.dictionary";

type ComponentPickerProps = {
  value: string | null;
  // previous — прежний выбор: по нему видно, что было взято из компонента
  onChange: (component: ComponentOption | null, previous: ComponentOption | null) => void;
};

// Выбор одного компонента, необязательный. Компонентов ещё нет — выбирать не из чего, поля тоже нет
export const ComponentPicker = ({ value, onChange }: ComponentPickerProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(componentDictionary);
  const { data: options = [] } = useComponentOptions();
  const selected = options.find((option) => option.id === value) ?? null;

  if (options.length === 0) return null;

  return (
    <Dropdown
      label={selected ? nameWithNote(selected, locale) : dictionary.picker.none}
      icon={selected && <ComponentMedia mediaType={selected.mediaType} emoji={selected.emoji} picture={selected.picture} />}
      variant="block"
    >
      {(close) => {
        const select = (component: ComponentOption | null) => {
          onChange(component, selected);
          close();
        };

        return (
          <ComponentMenu
            options={options}
            value={value}
            before={
              <>
                <MenuItem checked={value === null} onClick={() => select(null)}>
                  {dictionary.picker.none}
                </MenuItem>
                <MenuSeparator />
              </>
            }
            onSelect={select}
          />
        );
      }}
    </Dropdown>
  );
};
