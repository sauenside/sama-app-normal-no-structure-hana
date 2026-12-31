import type { ComponentType } from "react";
import { ICON_SIZE } from "@/shared/config/icon";
import "./icon-badge.css";

export type BadgeIcon = ComponentType<{ size: number }>;

// Иконка в круглой подложке. Внутри ссылки темнеет, когда на ссылку навели
export const IconBadge = ({ icon: Icon }: { icon: BadgeIcon }) => (
  <div className="icon-badge">
    <Icon size={ICON_SIZE.large} />
  </div>
);
