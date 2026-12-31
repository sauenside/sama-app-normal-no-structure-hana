"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useShallow } from "zustand/shallow";
import { PanelLeft } from "lucide-react";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { NAVIGATION, findActive } from "@/shared/config/navigation";
import { PROJECT_NAME } from "@/shared/config/project";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { useSidebarStore } from "../model/sidebar.store";
import "./sidebar.css";

export const Sidebar = () => {
  const common = useDictionary(commonDictionary);
  const pathname = usePathname();
  const activeKey = findActive(pathname)?.item.key;

  const { collapsed, isPeek, toggle, closeSidebar, toggleCollapsed, openPeek, closePeek } = useSidebarStore(
    useShallow((state) => ({
      collapsed: state.collapsed,
      isPeek: state.isPeek,
      toggle: state.toggle,
      closeSidebar: state.closeSidebar,
      toggleCollapsed: state.toggleCollapsed,
      openPeek: state.openPeek,
      closePeek: state.closePeek,
    })),
  );

  return (
    <div className={clsx("sidebar", collapsed && !isPeek && "is-collapsed")} onMouseLeave={closePeek}>
      <div className="sidebar-header">
        <IconButton className="sidebar-toggle-mobile" onClick={toggle}>
          <PanelLeft size={ICON_SIZE.medium} />
        </IconButton>
        <IconButton className="sidebar-toggle-desktop" onClick={toggleCollapsed} onMouseEnter={openPeek}>
          <PanelLeft size={ICON_SIZE.medium} />
        </IconButton>

        <div className="sidebar-logo">{PROJECT_NAME}</div>
      </div>

      <div className="sidebar-navigation">
        {NAVIGATION.map((section) => (
          <div className="sidebar-group" key={section.key}>
            <div className="sidebar-group-title">{formatText(common.sections[section.key], TEXT_CASE.label)}</div>

            {section.items.map(({ key, href, icon: Icon }) => (
              <Link
                className={clsx("sidebar-item", key === activeKey && "is-active")}
                href={href}
                onClick={closeSidebar}
                key={key}
              >
                <Icon size={ICON_SIZE.medium} />
                <div className="sidebar-item-label">{formatText(common.pages[key], TEXT_CASE.label)}</div>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
