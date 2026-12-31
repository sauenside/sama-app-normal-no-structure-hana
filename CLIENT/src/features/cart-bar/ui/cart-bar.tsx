"use client";

import { ShoppingBag } from "lucide-react";
import { countItems, useCartStore } from "@/entities/cart";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { useLocale } from "@/shared/providers";
import { PrimaryButton } from "@/shared/ui/controls/primary-button";
import "./cart-bar.css";

// Корзина под рукой в длинном меню, заметнее иконки в шапке. Пустую не показываем
export const CartBar = () => {
  const { dictionary, toPath } = useLocale();
  const count = useCartStore(countItems);

  if (count === 0) return null;

  return (
    <div className="cart-bar">
      <PrimaryButton href={toPath(ROUTES.cart)} icon={<ShoppingBag size={ICON_SIZE.medium} />}>
        {`${dictionary.cart}: ${count}`}
      </PrimaryButton>
    </div>
  );
};
