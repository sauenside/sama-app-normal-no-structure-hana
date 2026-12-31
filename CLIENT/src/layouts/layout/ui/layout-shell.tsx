"use client";

import { useEffect, type ComponentProps, type ReactNode } from "react";
import clsx from "clsx";
import { ListSortDescending } from "lucide-react";
import { usePathname } from "next/navigation";
import { ICON_SIZE } from "@/shared/config/icon";
import type { NameAnimation } from "@/shared/config/name-animation";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { Header } from "@/widgets/header";
import { Sidebar, useSidebarStore } from "@/widgets/sidebar";
import "./layout.css";

type LayoutShellProps = ComponentProps<typeof Sidebar> & {
  nameAnimation: NameAnimation;
  children: ReactNode;
};

// Панель, шапка и страница
export const LayoutShell = ({ nameAnimation, children, ...sidebar }: LayoutShellProps) => {
  const pathname = usePathname();
  const { isOpen, isCollapsed, toggle, close } = useSidebarStore();

  // Сохранённое состояние панели читаем после первого рендера: на сервере его нет, и разметка бы не совпала
  useEffect(() => {
    void useSidebarStore.persist.rehydrate();
  }, []);

  // Открылась другая страница или язык: панель на телефоне закрывается
  useEffect(close, [pathname, close]);

  return (
    <div className={clsx("layout", isOpen && "is-shifted", !isCollapsed && "is-expanded")}>
      <Sidebar {...sidebar} />
      <div className="layout-body" onClick={() => isOpen && close()}>
        <Header
          siteName={sidebar.siteName}
          nameAnimation={nameAnimation}
          locales={sidebar.locales}
          start={
            <IconButton onClick={toggle}>
              <ListSortDescending size={ICON_SIZE.medium} />
            </IconButton>
          }
        />
        <div className={clsx("layout-page", isOpen && "is-inactive")}>{children}</div>
      </div>
    </div>
  );
};
