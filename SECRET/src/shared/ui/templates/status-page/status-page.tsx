import type { ReactNode } from "react";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import "./status-page.css";

type StatusPageProps = {
  icon: ReactNode;
  text: string;
  // Что делать дальше, например «к категориям»
  action: ReactNode;
};

// Каркас страницы без содержимого: не найдена, ошибка. Название стоит в шапке, здесь — пояснение и кнопка
export const StatusPage = ({ icon, text, action }: StatusPageProps) => (
  <div className="status-page">
    {icon}
    <div className="status-page-text">{formatText(text, TEXT_CASE.hint)}</div>
    {action}
  </div>
);
