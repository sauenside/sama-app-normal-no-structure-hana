import type { ReactNode } from "react";
import "./resource-page.css";

type ResourcePageProps = {
  // Кнопка «Создать» и меню «Действия»
  actions?: ReactNode;
  metrics?: ReactNode;
  // Сортировка, поиск, фильтры
  toolbar?: ReactNode;
  table: ReactNode;
};

// Каркас страницы ресурса. Страница передаёт блоки по именам, порядок задаётся здесь —
// один на категории, продукты, акции и остальные страницы панели. Чего нет — то не выводится
export const ResourcePage = ({ actions, metrics, toolbar, table }: ResourcePageProps) => (
  <div className="resource-page">
    {actions}
    {metrics}
    {toolbar}
    {table}
  </div>
);
