import type { ReactNode } from "react";
import "./form-actions.css";

// Кнопки под полями: стоят слева в одну линию и не растягиваются на ширину формы
export const FormActions = ({ children }: { children: ReactNode }) => <div className="form-actions">{children}</div>;
