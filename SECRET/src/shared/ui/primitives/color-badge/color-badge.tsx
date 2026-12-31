import type { ReactNode } from "react";
import { getTextColor } from "@/shared/lib/color";
import "./color-badge.css";

type ColorBadgeProps = {
  // Фон вида #rrggbb, цвет текста подбирается по нему
  color: string;
  // Перед текстом, например эмодзи
  icon?: ReactNode;
  children: string;
};

// Цветная плашка с коротким текстом
export const ColorBadge = ({ color, icon, children }: ColorBadgeProps) => (
  <div className="color-badge" style={{ color: getTextColor(color), background: color }}>
    {icon}
    <div className="color-badge-text">{children}</div>
  </div>
);
