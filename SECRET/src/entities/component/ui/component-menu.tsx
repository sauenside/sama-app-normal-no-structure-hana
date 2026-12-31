import type { ReactNode } from "react";
import { useDictionary, useLocale } from "@/shared/i18n";
import { nameWithNote, searchText } from "@/shared/lib/localized";
import { MenuItem, MenuOptions } from "@/shared/ui/overlays/dropdown";
import { componentMarksLabel } from "../model/component-marks-label";
import type { ComponentOption } from "../model/schemas";
import { componentDictionary } from "../dictionary/component.dictionary";
import { ComponentMedia } from "./component-media";

type ComponentMenuProps = {
  options: ComponentOption[];
  // Выбранный отмечен галочкой
  value?: string | null;
  // Если выбирать не из чего
  emptyText?: string;
  // Пункты над списком, например «без компонента»
  before?: ReactNode;
  onSelect: (component: ComponentOption) => void;
};

// Содержимое меню выбора компонента
export const ComponentMenu = ({ options, value, emptyText, before, onSelect }: ComponentMenuProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(componentDictionary);

  return (
    <MenuOptions
      options={options}
      getText={searchText}
      placeholder={dictionary.picker.search}
      emptyText={emptyText}
      before={before}
    >
      {(option) => (
        <MenuItem
          key={option.id}
          checked={option.id === value}
          hint={componentMarksLabel(option, locale)}
          onClick={() => onSelect(option)}
        >
          <ComponentMedia mediaType={option.mediaType} emoji={option.emoji} picture={option.picture} />
          {nameWithNote(option, locale)}
        </MenuItem>
      )}
    </MenuOptions>
  );
};
