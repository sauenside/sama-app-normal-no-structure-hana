"use client";

import clsx from "clsx";
import { LayoutGrid, LayoutList } from "lucide-react";
import { categoryDictionary } from "@/entities/category";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { useMenuViewStore } from "../model/menu-view.store";
import "./view-switch.css";

const VIEW_OPTIONS = [
  { value: "vertical", icon: LayoutGrid },
  { value: "horizontal", icon: LayoutList },
] as const;

export const ViewSwitch = () => {
  const dictionary = useDictionary(categoryDictionary);
  const { view, setView } = useMenuViewStore();

  return (
    <div className="board-view-switch">
      {VIEW_OPTIONS.map(({ value, icon: Icon }) => (
        <IconButton
          key={value}
          className={clsx(view === value && "is-active")}
          onClick={() => setView(value)}
        >
          <Icon size={ICON_SIZE.medium} />
          <div className="board-view-label">{formatText(dictionary.board[value], TEXT_CASE.button)}</div>
        </IconButton>
      ))}
    </div>
  );
};
