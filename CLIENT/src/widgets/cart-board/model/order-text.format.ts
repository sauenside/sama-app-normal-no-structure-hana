import type { Currency } from "@/shared/config/currency";
import type { Dictionary } from "@/shared/config/dictionary";
import { formatMoney, formatText } from "@/shared/lib/formatters";
import { toWhatsappUrl } from "@/shared/lib/phone";
import { sumRows, type CartRow, type CartService } from "./cart-rows";

type Order = { rows: CartRow[]; service: CartService | null };

// «Флэт уайт, 2 шт: 2 160 ₸» и ниже, что выбрано
const formatRow = (
  { line, product, labels, price }: CartRow,
  { units, priceOnRequest }: Dictionary,
  currency: Currency,
) =>
  product
    ? [
        `${formatText(product.name)}, ${line.quantity} ${units[product.unit]}: ${price === null ? priceOnRequest : formatMoney(price, currency)}`,
        ...labels,
      ].join("\n")
    : "";

const formatOrder = ({ rows, service }: Order, dictionary: Dictionary, currency: Currency) =>
  [
    formatText(dictionary.orderGreeting),
    ...rows.map((row) => formatRow(row, dictionary, currency)),
    service &&
      `${formatText(dictionary.service)} ${service.percent} ${dictionary.units.PERCENT}: ${formatMoney(service.price, currency)}`,
    rows.some(({ price }) => price !== null) &&
      `${formatText(dictionary.total)}: ${formatMoney(sumRows(rows) + (service?.price ?? 0), currency)}`,
  ]
    .filter(Boolean)
    .join("\n\n");

// Чат магазина, в котором заказ уже набран
export const toOrderUrl = (phone: string, order: Order, dictionary: Dictionary, currency: Currency) =>
  toWhatsappUrl(phone, formatOrder(order, dictionary, currency));
