import type { ReactNode } from "react";
import "./field-action.css";

type FieldActionProps = {
  // Кнопка справа от поля, например «добавить»
  action: ReactNode;
  children: ReactNode;
};

export const FieldAction = ({ action, children }: FieldActionProps) => (
  <div className="field-action">
    {children}
    {action}
  </div>
);
