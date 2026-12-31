import { LayoutGrid, LayoutList } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { useMenuViewStore } from "../model/menu-view.store";
import "./view-switch.css";

const VIEW_OPTIONS = [
  { value: "vertical", icon: LayoutGrid },
  { value: "horizontal", icon: LayoutList },
] as const;

export const ViewSwitch = () => {
  const { dictionary } = useLocale();
  const { view, setView } = useMenuViewStore();

  return (
    <div className="view-switch">
      {VIEW_OPTIONS.map(({ value, icon: Icon }) => (
        <IconButton key={value} isActive={view === value} onClick={() => setView(value)}>
          <Icon size={ICON_SIZE.medium} />
          <div className="view-switch-label">{formatText(dictionary[value])}</div>
        </IconButton>
      ))}
    </div>
  );
};
