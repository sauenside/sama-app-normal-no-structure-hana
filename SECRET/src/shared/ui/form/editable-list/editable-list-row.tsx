import type { ReactNode } from "react";
import clsx from "clsx";
import { EditableListButtons, type EditableListButtonsProps } from "./editable-list-buttons";

type EditableListRowProps = EditableListButtonsProps & {
  // Название
  field: ReactNode;
  // Поле справа от него, если список с колонкой значения
  valueField?: ReactNode;
  // Поле во всю ширину под ними, необязательное
  extraField?: ReactNode;
  // Свои настройки строки под полями слева
  children: ReactNode;
};

// Строка списка: сверху поля, под ними настройки, порядок и удаление
export const EditableListRow = ({ field, valueField, extraField, children, ...buttons }: EditableListRowProps) => (
  <div className="editable-list-row">
    <div className={clsx("editable-list-fields", !!valueField && "has-value")}>
      <div className="editable-list-field">{field}</div>
      {valueField}
    </div>
    {extraField}

    <div className="editable-list-tools">
      <div className="editable-list-settings">{children}</div>
      <EditableListButtons {...buttons} />
    </div>
  </div>
);
