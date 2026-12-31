import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { categoryDictionary, type CategoryListItem } from "@/entities/category";
import { useInvalidateProducts } from "@/entities/product";
import { getApiErrorMessage } from "@/shared/api/schemas";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { sortByIds } from "@/shared/lib/collections";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { toast } from "@/shared/ui/overlays/toast";
import { menuApi } from "../api/menu.api";

// Где двигали → новый порядок: у корневых категорий ключ ROOT, у подкатегорий и продуктов id их категории
type Orders = Record<string, string[]>;

const ROOT = "root";

const NO_ORDERS = { categories: {}, products: {} } satisfies Record<string, Orders>;

const applyOrder = <T extends { id: string }>(items: T[], ids?: string[]) => (ids ? sortByIds(items, ids) : items);

// Режим перестановки: пока его не сохранили, новый порядок живёт только на странице и уходит одним запросом
export const useMenuOrder = (categories: CategoryListItem[] = []) => {
  const locale = useLocale();
  const common = useDictionary(commonDictionary);
  const { board } = useDictionary(categoryDictionary);
  const invalidate = useInvalidateProducts();
  const [isSorting, setSorting] = useState(false);
  const [orders, setOrders] = useState<Record<"categories" | "products", Orders>>(NO_ORDERS);
  const hasChanges = Object.values(orders).some((groups) => Object.keys(groups).length > 0);
  useLeaveGuard(hasChanges);

  const stop = () => {
    setSorting(false);
    setOrders(NO_ORDERS);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      await menuApi.reorder({
        categories: Object.values(orders.categories),
        products: Object.values(orders.products),
      });
      // Свой порядок убираем, когда новый уже пришёл с сервера: иначе карточки на миг вернулись бы на старые места
      await invalidate();
    },
    onSuccess: () => {
      stop();
      toast.success(board.orderSaved);
    },
    onError: (error) => toast.error(common.notSaved, { text: getApiErrorMessage(error, locale) }),
  });

  const move = (kind: keyof typeof orders) => (ids: string[], groupId = ROOT) =>
    setOrders((current) => ({ ...current, [kind]: { ...current[kind], [groupId]: ids } }));

  return {
    categories: applyOrder(categories, orders.categories[ROOT]).map((category) => ({
      ...category,
      children: applyOrder(category.children ?? [], orders.categories[category.id]),
    })),
    productOrders: orders.products,
    isSorting,
    // Пока порядок сохраняется, двигать уже нельзя
    canMove: isSorting && !isPending,
    isSaving: isPending,
    moveCategories: move("categories"),
    moveProducts: move("products"),
    start: () => setSorting(true),
    cancel: stop,
    // Ничего не передвинули: отправлять нечего
    save: () => (hasChanges ? mutate() : stop()),
  };
};

export type MenuOrder = ReturnType<typeof useMenuOrder>;
