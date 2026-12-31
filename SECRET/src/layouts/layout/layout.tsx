"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useShallow } from "zustand/shallow";
import { ListSortDescending } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { IconButton } from "@/shared/ui/controls/icon-button";
import { Header } from "@/widgets/header";
import { Sidebar, useSidebarStore } from "@/widgets/sidebar";
import "./layout.css";

type LayoutProps = {
  children: ReactNode;
};

export const Layout = ({ children }: LayoutProps) => {
  const pathname = usePathname();
  const { open, collapsed, closeSidebar, toggle } = useSidebarStore(
    useShallow((state) => ({
      open: state.open,
      collapsed: state.collapsed,
      closeSidebar: state.closeSidebar,
      toggle: state.toggle,
    })),
  );

  // Сохранённое состояние меню читаем после первого рендера: на сервере его нет, и разметка бы не совпала
  useEffect(() => {
    void useSidebarStore.persist.rehydrate();
  }, []);

  // Открылась другая страница — меню на телефоне закрывается. Клика по пункту мало: пока в форме
  // есть несохранённые изменения, его перехватывает предупреждение, а переход происходит позже
  useEffect(closeSidebar, [pathname, closeSidebar]);

  // Пока не вошли, ни меню, ни шапки
  if (pathname === ROUTES.login()) return children;

  return (
    <div
      className={clsx(
        "layout",
        open && "is-shifted",
        !collapsed && "is-expanded",
      )}
    >
      <Sidebar />
      <div className="layout-body" onClick={() => open && closeSidebar()}>
        <Header
          start={
            <IconButton onClick={toggle}>
              <ListSortDescending size={ICON_SIZE.medium} />
            </IconButton>
          }
        />
        <div className={clsx("layout-page", open && "is-inactive")}>
          {children}
        </div>
      </div>
    </div>
  );
};
