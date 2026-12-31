import type { ReactNode } from "react";
import clsx from "clsx";
import { EditableListButtons, type EditableListButtonsProps } from "./editable-list-buttons";
import "./editable-list.css";

// Короткий список: каждая строка в одну линию, без своих настроек
export const EditableLines = ({ children }: { children: ReactNode }) => <div className="editable-lines">{children}</div>;

type EditableLineProps = EditableListButtonsProps & {
  // Поле с названием
  field: ReactNode;
  // Второе поле справа, например цвет
  valueField?: ReactNode;
};

export const EditableLine = ({ field, valueField, ...buttons }: EditableLineProps) => (
  <div className={clsx("editable-line", !!valueField && "has-value")}>
    <div className="editable-list-field">{field}</div>
    {valueField}
    <EditableListButtons {...buttons} />
  </div>
);
