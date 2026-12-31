import type { ReactNode } from "react";
import "./form-page.css";

// Каркас страницы с формой: настройки, создание и изменение записи
export const FormPage = ({ children }: { children: ReactNode }) => <div className="form-page">{children}</div>;
