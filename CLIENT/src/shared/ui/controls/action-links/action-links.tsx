import type { ComponentType } from "react";
import { ICON_SIZE } from "@/shared/config/icon";
import { formatText } from "@/shared/lib/formatters";
import { getLinkTarget } from "@/shared/lib/link-target";
import "./action-links.css";

export type ActionLink = {
  id: string;
  name: string;
  icon: ComponentType<{ size: number }>;
  href: string;
};

// Круглые кнопки с подписью: позвонить, написать, открыть карту
export const ActionLinks = ({ links }: { links: ActionLink[] }) => (
  <div className="action-links">
    {links.map(({ id, name, icon: Icon, href }) => (
      <a key={id} href={href} target={getLinkTarget(href)} className="action-link">
        <div className="action-link-icon">
          <Icon size={ICON_SIZE.large} />
        </div>
        {formatText(name)}
      </a>
    ))}
  </div>
);
