import { create } from "zustand";
import { persist } from "zustand/middleware";

type SidebarState = {
  // На телефоне: страница сдвинута, панель видна
  isOpen: boolean;
  // На компьютере: от панели остались иконки
  isCollapsed: boolean;
  // Свёрнутая панель раскрыта, пока на ней мышь
  isPeek: boolean;

  toggle: () => void;
  close: () => void;
  toggleCollapsed: () => void;
  openPeek: () => void;
  closePeek: () => void;
};

const STORAGE_KEY = "sidebar";

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      isOpen: false,
      isCollapsed: false,
      isPeek: false,

      toggle: () => set(({ isOpen }) => ({ isOpen: !isOpen })),
      close: () => set({ isOpen: false }),
      toggleCollapsed: () => set(({ isCollapsed }) => ({ isCollapsed: !isCollapsed, isPeek: false })),
      openPeek: () => set(({ isCollapsed }) => (isCollapsed ? { isPeek: true } : {})),
      closePeek: () => set({ isPeek: false }),
    }),
    {
      name: STORAGE_KEY,
      partialize: ({ isCollapsed }) => ({ isCollapsed }),
      skipHydration: true,
    },
  ),
);
