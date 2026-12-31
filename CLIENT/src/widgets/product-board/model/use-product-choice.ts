import { useState } from "react";
import { useCartStore } from "@/entities/cart";
import {
  hasMissing,
  isChoiceFit,
  isInStock,
  toDefaultChoice,
  type Product,
  type ProductChoice,
} from "@/entities/product";
import { useLocale } from "@/shared/providers";

// Что выбрано на странице продукта, пока он не в корзине
export const useProductChoice = (product: Product) => {
  const { locale } = useLocale();
  const { add, addKnown } = useCartStore();
  const [choice, setChoice] = useState(() => toDefaultChoice(product));
  const [quantity, setQuantity] = useState(1);
  // Ровно этот выбор уже в корзине, следующая правка начинает новый
  const [isAdded, setIsAdded] = useState(false);

  const isMissing = hasMissing(product, choice);

  return {
    choice,
    quantity,
    isAdded,
    isMissing,
    // Обязательное ещё можно выбрать, всё остальное уже не исправить
    isAvailable: isMissing ? isInStock(product, choice) : isChoiceFit(product, choice),

    change: (patch: Partial<ProductChoice>) => {
      setChoice({ ...choice, ...patch });
      setIsAdded(false);
    },
    changeQuantity: (value: number) => {
      setQuantity(value);
      setIsAdded(false);
    },
    add: () => {
      add({ productId: product.id, unit: product.unit, choice, quantity });
      addKnown(product, locale);
      setIsAdded(true);
    },
  };
};
