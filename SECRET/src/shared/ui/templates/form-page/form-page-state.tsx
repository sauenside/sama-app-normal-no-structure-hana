import type { ReactNode } from "react";
import "./form-page-state.css";

// Вместо формы, пока она загружается или если записи нет: крутилка или короткий текст
export const FormPageState = ({ children }: { children: ReactNode }) => (
  <div className="form-page-state">{children}</div>
);
