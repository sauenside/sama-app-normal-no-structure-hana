import type { ReactNode } from "react";
import { formatText } from "@/shared/lib/formatters";
import { BackButton } from "@/shared/ui/controls/back-button";
import { Hint } from "@/shared/ui/primitives/hint";
import "./page-header.css";

type PageHeaderProps = {
  title: string;
  // Пояснение под названием
  hint?: string;
  // Кнопка справа
  action?: ReactNode;
};

// Шапка самой страницы. На компьютере «назад» стоит в шапке сайта, здесь остаётся название
export const PageHeader = ({ title, hint, action }: PageHeaderProps) => (
  <div className="page-header">
    <BackButton />
    <div className="page-header-title">{formatText(title)}</div>
    {action}
    {hint && <Hint>{hint}</Hint>}
  </div>
);
