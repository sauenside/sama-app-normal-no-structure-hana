import { create } from "zustand";

type MenuState = {
  // null — первая категория
  categoryId: string | null;
  search: string;
  // Метка на странице поиска, null — не выбрана
  labelId: string | null;

  setCategoryId: (categoryId: string) => void;
  setSearch: (search: string) => void;
  setLabelId: (labelId: string | null) => void;
};

// Живёт, пока открыт сайт: вернулись из продукта и попали на то же место. Обновили страницу, и меню снова с начала
export const useMenuStore = create<MenuState>()((set) => ({
  categoryId: null,
  search: "",
  labelId: null,

  setCategoryId: (categoryId) => set({ categoryId }),
  setSearch: (search) => set({ search }),
  setLabelId: (labelId) => set({ labelId }),
}));
