import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import {

  VISIBILITY_STATUSES,
  getVisibility,
  visibilityToFlags,
  type Visibility,
  type VisibilityLabels,
} from "@/shared/lib/visibility";
import { Dropdown, MenuItem } from "../../overlays/dropdown";
import { VisibilityStatus } from "../../primitives/visibility-status";

type VisibilityPickerProps = {
  value: Visibility;
  labels?: VisibilityLabels;
  // Приходят только флаги, которые нужно поменять
  onChange: (flags: Partial<Visibility>) => void;
};

// Видимость строки списка одной кнопкой: у целой записи для неё есть своя вкладка
export const VisibilityPicker = ({ value, labels: ownLabels, onChange }: VisibilityPickerProps) => {
  const common = useDictionary(commonDictionary);
  const labels = ownLabels ?? common.visibility;
  const current = getVisibility(value);

  return (
    <Dropdown label={<VisibilityStatus status={current} labels={labels} />} variant="compact">
      {(close) =>
        VISIBILITY_STATUSES.map((status) => (
          <MenuItem
            key={status}
            checked={status === current}
            onClick={() => {
              onChange(visibilityToFlags(status));
              close();
            }}
          >
            {labels[status]}
          </MenuItem>
        ))
      }
    </Dropdown>
  );
};
