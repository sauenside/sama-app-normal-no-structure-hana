import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import "./option.css";

type OptionProps = {
  isActive: boolean;
  // С остальным выбранным не сочетается
  isDisabled?: boolean;
  // Нет в наличии ни в каком сочетании
  isGone?: boolean;
  onClick: () => void;
  children: string;
};

// Один вариант из нескольких капсулой: размер, сироп
export const Option = ({ isActive, isDisabled, isGone, onClick, children }: OptionProps) => (
  <button
    type="button"
    className={clsx("option", isActive && "is-active", isGone && "is-gone")}
    disabled={isDisabled}
    onClick={onClick}
  >
    {formatText(children)}
  </button>
);
