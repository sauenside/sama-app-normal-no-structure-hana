import { useState } from "react";
import type { CartLine } from "@/entities/cart";

// Какие продукты спросить у сервера. Список только растёт: положили новый — спрашиваем снова,
// убрали строку — новый запрос не нужен
export const useRequestedIds = (lines: CartLine[]) => {
  const [requestedIds, setRequestedIds] = useState<string[]>([]);
  const newIds = lines.map(({ productId }) => productId).filter((id) => !requestedIds.includes(id));
  if (newIds.length > 0) setRequestedIds([...new Set([...requestedIds, ...newIds])]);

  return requestedIds;
};
