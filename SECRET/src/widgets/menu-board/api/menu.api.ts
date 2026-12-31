import { http } from "@/shared/api/client";

// Каждая группа: соседи в новом порядке, например продукты одной категории
export type MenuOrder = { categories: string[][]; products: string[][] };

export const menuApi = {
  reorder: async (order: MenuOrder) => {
    await http.patch("/menu/order", order);
  },
};
