import { Check } from "lucide-react";
import { MAX_QUANTITY } from "@/entities/cart";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { formatMoney } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { PrimaryButton } from "@/shared/ui/controls/primary-button";
import { Stepper } from "@/shared/ui/controls/stepper";
import "./buy-bar.css";

type BuyBarProps = {
  // Почему заказать нельзя
  reason: string | null;
  // null — цена по запросу
  price: number | null;
  quantity: number;
  isAdded: boolean;
  onQuantityChange: (quantity: number) => void;
  onAdd: () => void;
};

export const BuyBar = ({ reason, price, quantity, isAdded, onQuantityChange, onAdd }: BuyBarProps) => {
  const { dictionary, currency, toPath } = useLocale();

  if (reason) {
    return (
      <div className="buy-bar">
        <PrimaryButton isDisabled onClick={onAdd}>
          {reason}
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div className="buy-bar">
      <Stepper value={quantity} max={MAX_QUANTITY} onChange={onQuantityChange} />
      {isAdded ? (
        <PrimaryButton href={toPath(ROUTES.cart)} icon={<Check size={ICON_SIZE.medium} />}>
          {dictionary.openCart}
        </PrimaryButton>
      ) : (
        <PrimaryButton onClick={onAdd}>
          {[dictionary.addToCart, price !== null && formatMoney(price * quantity, currency)].filter(Boolean).join(", ")}
        </PrimaryButton>
      )}
    </div>
  );
};
