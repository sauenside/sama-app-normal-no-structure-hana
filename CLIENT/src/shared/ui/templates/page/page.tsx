import type { ReactNode } from "react";
import { formatText } from "@/shared/lib/formatters";
import "./page.css";

export const Page = ({ children }: { children: ReactNode }) => <div className="page">{children}</div>;

export const PageTitle = ({ children }: { children: string }) => (
  <div className="page-title">{formatText(children)}</div>
);

// Главное о странице крупно под названием: зарплата вакансии
export const PageLead = ({ children }: { children: string }) => (
  <div className="page-lead">{formatText(children)}</div>
);

// Название, срок и текст в одной колонке
export const PageContent = ({ children }: { children: ReactNode }) => <div className="page-content">{children}</div>;

// Блок под основным: продукты акции, «с этим берут»
export const PageSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="page-section">
    <div className="page-section-title">{formatText(title)}</div>
    {children}
  </div>
);

// Кнопки в ряд, если помещаются
export const PageActions = ({ children }: { children: ReactNode }) => <div className="page-actions">{children}</div>;
