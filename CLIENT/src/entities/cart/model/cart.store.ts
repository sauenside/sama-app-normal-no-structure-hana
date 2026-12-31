import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, ProductChoice } from "@/entities/product/@x/cart";
import type { Locale } from "@/shared/config/locale";

export const MAX_QUANTITY = 9999;

// Строка корзины: только выбор, продукты лежат рядом
export type CartLine = {
  // Продукт вместе с выбором: одинаковые складываются в одну строку
  id: string;
  productId: string;
  unit: Product["unit"];
  choice: ProductChoice;
  quantity: number;
};

// Продукты из корзины, какими их видели последний раз. С ними она открывается сразу,
// а свежие цены и наличие приходят с сервера чуть позже
export type KnownProducts = { locale: Locale; items: Product[] };

type CartState = {
  lines: CartLine[];
  known: KnownProducts | null;

  add: (line: Omit<CartLine, "id">) => void;
  addKnown: (product: Product, locale: Locale) => void;
  setKnown: (known: KnownProducts) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "cart";

// Порядок, в котором нажимали на варианты, не важен
export const toLineId = (productId: string, { variantId, optionIds, removedIds, bundle }: ProductChoice) =>
  JSON.stringify([
    productId,
    variantId,
    optionIds.toSorted(),
    removedIds.toSorted(),
    bundle.map((item) => [item.groupId, item.productId, item.optionIds.toSorted(), item.removedIds.toSorted()]),
  ]);

// Рекомендации в корзине не показываем, а места они занимают больше самого продукта
const toLight = (product: Product): Product => ({ ...product, recommendations: [] });

// Сколько штук в корзине. На развес — одна: 250 граммов это не 250 штук
export const countItems = ({ lines }: Pick<CartState, "lines">) =>
  lines.reduce((total, { unit, quantity }) => total + (unit === "PIECE" ? quantity : 1), 0);

const limitQuantity = (quantity: number) => Math.min(quantity, MAX_QUANTITY);

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      known: null,

      add: (added) =>
        set(({ lines }) => {
          const id = toLineId(added.productId, added.choice);

          return {
            lines: lines.some((line) => line.id === id)
              ? lines.map((line) =>
                  line.id === id ? { ...line, quantity: limitQuantity(line.quantity + added.quantity) } : line,
                )
              : [...lines, { ...added, id }],
          };
        }),

      addKnown: (product, locale) =>
        set(({ known }) => {
          const others = known?.locale === locale ? known.items.filter(({ id }) => id !== product.id) : [];
          return { known: { locale, items: [...others, toLight(product)] } };
        }),

      setKnown: ({ locale, items }) => set({ known: { locale, items: items.map(toLight) } }),

      setQuantity: (id, quantity) =>
        set(({ lines }) => ({ lines: lines.map((line) => (line.id === id ? { ...line, quantity } : line)) })),

      remove: (id) => set(({ lines }) => ({ lines: lines.filter((line) => line.id !== id) })),

      clear: () => set({ lines: [], known: null }),
    }),
    {
      name: STORAGE_KEY,
      // Поменяли устройство строки — поднять номер, старая корзина заменится пустой
      version: 2,
      migrate: () => ({ lines: [], known: null }),
    },
  ),
);
