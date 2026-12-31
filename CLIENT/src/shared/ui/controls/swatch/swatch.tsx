import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import "./swatch.css";

type SwatchProps = {
  // #rrggbb
  color: string;
  // Подсказка при наведении: сам кружок без надписи
  name: string;
  isActive: boolean;
  // С остальным выбранным не сочетается
  isDisabled: boolean;
  // Нет в наличии ни в каком сочетании
  isGone: boolean;
  onClick: () => void;
};

// Вариант цвета: только кружок, название выбранного стоит рядом с заголовком
export const Swatch = ({ color, name, isActive, isDisabled, isGone, onClick }: SwatchProps) => (
  <button
    type="button"
    title={formatText(name)}
    className={clsx("swatch", isActive && "is-active", isGone && "is-gone")}
    disabled={isDisabled}
    style={{ background: color }}
    onClick={onClick}
  />
);
