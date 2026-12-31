import { useState } from "react";
import { fillText, formatMoney, formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { OptionRow } from "@/shared/ui/controls/option-row";
import { Hint } from "@/shared/ui/primitives/hint";
import { sumRows, toServicePrice, type CartRow } from "../model/cart-rows";
import { OrderButton } from "./order-button";

type CartTotalProps = {
  // Только то, что можно заказать
  rows: CartRow[];
  serviceCharge: number | null;
  orderPhone: string | null;
  // Цены только что с сервера. Со старыми заказ не отправляем
  isFresh: boolean;
};

export const CartTotal = ({ rows, serviceCharge, orderPhone, isFresh }: CartTotalProps) => {
  const { dictionary, currency } = useLocale();
  // Обслуживание покупатель прибавляет сам
  const [isWithService, setIsWithService] = useState(false);
  const priced = rows.filter(({ price }) => price !== null);
  const sum = sumRows(rows);
  const service =
    serviceCharge !== null && priced.length > 0
      ? { percent: serviceCharge, price: toServicePrice(sum, serviceCharge) }
      : null;
  const addedService = isWithService ? service : null;

  return (
    <div className="cart-total">
      {service && (
        <OptionRow
          name={fillText(dictionary.withService, { percent: String(service.percent) })}
          media={null}
          price={service.price}
          isActive={isWithService}
          onChange={() => setIsWithService(!isWithService)}
        />
      )}
      <div className="cart-total-sum">
        <div>{formatText(dictionary.total)}</div>
        <div>
          {priced.length > 0
            ? formatMoney(sum + (addedService?.price ?? 0), currency)
            : formatText(dictionary.priceOnRequest)}
        </div>
      </div>
      {priced.length > 0 && priced.length < rows.length && <Hint>{dictionary.totalExcluded}</Hint>}
      {orderPhone && <OrderButton rows={rows} service={addedService} phone={orderPhone} isFresh={isFresh} />}
    </div>
  );
};
