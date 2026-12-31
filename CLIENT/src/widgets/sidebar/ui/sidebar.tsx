"use client";

import clsx from "clsx";
import { PanelLeft } from "lucide-react";
import { usePathname } from "next/navigation";
import { ICON_SIZE } from "@/shared/config/icon";
import type { Locale } from "@/shared/config/locale";
import { ROUTES } from "@/shared/config/routes";
import { formatText } from "@/shared/lib/formatters";
import { splitLocalePath } from "@/shared/lib/locale-path";
import { useLocale } from "@/shared/providers";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { PageLink } from "@/shared/ui/primitives/page-link";
import { SECTIONS, type SectionName } from "../model/sections.config";
import { useSidebarStore } from "../model/sidebar.store";
import { SidebarLocales } from "./sidebar-locales";
import "./sidebar.css";

type SidebarProps = {
  siteName: string;
  logoUrl?: string;
  locales: Locale[];
  // Разделы, которые админ может скрыть, остальные видны всегда
  sections: Partial<Record<SectionName, boolean>>;
};

// Меню живёт на главной, но продукты тоже его часть
const isSectionActive = (name: SectionName, path: string) =>
  name === "menu" ? path === "/" || path.startsWith("/products/") : path.startsWith(ROUTES[name]);

export const Sidebar = ({ siteName, logoUrl, locales, sections }: SidebarProps) => {
  const { dictionary, toPath } = useLocale();
  const { path } = splitLocalePath(usePathname());
  const { isCollapsed, isPeek, close, toggleCollapsed, openPeek, closePeek } = useSidebarStore();

  return (
    <div className={clsx("sidebar", isCollapsed && !isPeek && "is-collapsed")} onMouseLeave={closePeek}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          {logoUrl ? <img src={logoUrl} alt={siteName} /> : Array.from(siteName).at(0)}
        </div>
        <IconButton onClick={toggleCollapsed} onMouseEnter={openPeek}>
          <PanelLeft size={ICON_SIZE.medium} />
        </IconButton>
        <div className="sidebar-title">{siteName}</div>
      </div>
      <div className="sidebar-navigation">
        {SECTIONS.filter(({ name }) => sections[name] ?? true).map(({ name, icon: Icon }) => (
          <PageLink
            key={name}
            href={toPath(ROUTES[name])}
            className={clsx("sidebar-item", isSectionActive(name, path) && "is-active")}
            onClick={close}
          >
            <Icon size={ICON_SIZE.medium} />
            <div className="sidebar-item-label">{formatText(dictionary[name])}</div>
          </PageLink>
        ))}
        <SidebarLocales locales={locales} onSelect={close} />
      </div>
    </div>
  );
};
