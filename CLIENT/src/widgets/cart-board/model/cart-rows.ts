import type { CartLine, KnownProducts } from "@/entities/cart";
import { choiceLabels, isChoiceFit, toChoicePrice, type Product } from "@/entities/product";
import type { Dictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";

export type CartRow = {
  line: CartLine;
  // undefined — продукт убрали из каталога
  product?: Product;
  // Можно ли заказать ровно то, что лежит в корзине
  isFit: boolean;
  labels: string[];
  // За одну единицу с выбранным
  unitPrice: Pick<Product, "price" | "sale">;
  // За всё количество, null — цена по запросу
  price: number | null;
};

// Чем показать корзину, пока не пришли свежие цены. Ничего не знаем или язык другой — ждём сервер
export const findKnown = (lines: CartLine[], known: KnownProducts | null, locale: Locale) =>
  known?.locale === locale && lines.some(({ productId }) => known.items.some(({ id }) => id === productId))
    ? known.items
    : undefined;

// Строки корзины со свежими названиями и ценами
export const toCartRows = (lines: CartLine[], products: Product[], dictionary: Dictionary): CartRow[] =>
  lines.map((line) => {
    const product = products.find(({ id }) => id === line.productId);
    if (!product) return { line, isFit: false, labels: [], unitPrice: { price: null, sale: null }, price: null };

    const unitPrice = toChoicePrice(product, line.choice);
    const price = unitPrice.sale?.price ?? unitPrice.price;
    return {
      line,
      product,
      isFit: isChoiceFit(product, line.choice),
      labels: choiceLabels(product, line.choice, dictionary),
      unitPrice,
      price: price === null ? null : price * line.quantity,
    };
  });

// Обслуживание, если покупатель его прибавил: «обслуживание 15 %: 359 ₸»
export type CartService = { percent: number; price: number };

// Цены целые, обслуживание тоже
export const toServicePrice = (sum: number, percent: number) => Math.round((sum * percent) / 100);

export const sumRows = (rows: CartRow[]) => rows.reduce((total, { price }) => total + (price ?? 0), 0);
