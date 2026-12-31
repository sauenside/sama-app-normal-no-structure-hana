import type { ReactNode } from "react";
import clsx from "clsx";
import { formatText } from "@/shared/lib/formatters";
import { Hint } from "@/shared/ui/primitives/hint";
import "./picker.css";

type PickerProps = {
  title: string;
  // Что выбрано, если на самих вариантах этого не прочитать: «цвет: белый»
  value?: string;
  hint?: string;
  // Обязательное, а выбора ещё нет
  isMissing?: boolean;
  // Тексты вариантов: капсулы одной ширины, по самому длинному
  labels?: string[];
  // Коротких вариантов мало: в один ряд во всю ширину, каждый по длине своего слова
  isRow?: boolean;
  // Варианты строками в карточке. Без labels, isRow и isList варианты — кружки
  isList?: boolean;
  children: ReactNode;
};

// 30px — поля капсулы по бокам
const toColumns = (labels: string[]) => {
  const length = Math.max(...labels.map((label) => label.length));
  return `repeat(auto-fill, minmax(min(${length}ch + 30px, 100%), max-content))`;
};

export const Picker = ({ title, value, hint, isMissing, labels, isRow, isList, children }: PickerProps) => (
  <div className={clsx("picker", isMissing && "is-missing")}>
    <div className="picker-title">{formatText([title, value].filter(Boolean).join(": "))}</div>
    {hint && <Hint>{hint}</Hint>}
    <div
      className={clsx("picker-options", isRow && "is-row", isList && "is-list", !labels && !isRow && !isList && "is-round")}
      style={labels && { gridTemplateColumns: toColumns(labels) }}
    >
      {children}
    </div>
  </div>
);
