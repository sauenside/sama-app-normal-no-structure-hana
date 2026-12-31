import type { ReactNode } from "react";
import clsx from "clsx";
import "./editable-list.css";

type EditableListProps = {
  // Подпись широкой колонки с названием
  title: ReactNode;
  // Подпись узкой колонки со значением, если она есть
  valueTitle?: ReactNode;
  // Строки EditableListRow
  children: ReactNode;
};

// Список строк, которые заполняют прямо в форме, например варианты модификатора
export const EditableList = ({ title, valueTitle, children }: EditableListProps) => (
  <div className="editable-list">
    <div className={clsx("editable-list-head", !!valueTitle && "has-value")}>
      <div className="editable-list-title">{title}</div>
      {valueTitle && <div>{valueTitle}</div>}
    </div>
    {children}
  </div>
);
