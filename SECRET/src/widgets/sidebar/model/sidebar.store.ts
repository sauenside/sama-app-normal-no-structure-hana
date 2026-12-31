import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SidebarState {
  open: boolean;
  collapsed: boolean;
  isPeek: boolean;

  toggle: () => void;
  toggleCollapsed: () => void;

  closeSidebar: () => void;

  openPeek: () => void;
  closePeek: () => void;
}

const STORAGE_KEY = "sidebar";

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      open: false,
      collapsed: false,
      isPeek: false,

      toggleCollapsed: () =>
        set((state) => ({
          collapsed: !state.collapsed,
          isPeek: false,
        })),

      closeSidebar: () => set({ open: false }),
      toggle: () => set((state) => ({ open: !state.open })),

      openPeek: () => set((state) => (state.collapsed ? { isPeek: true } : {})),

      closePeek: () => set({ isPeek: false }),
    }),
    {
      name: STORAGE_KEY,
      partialize: ({ collapsed }) => ({ collapsed }),
      skipHydration: true,
    },
  ),
);