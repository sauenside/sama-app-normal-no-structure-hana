import { ICON_SIZE } from "@/shared/config/icon";
import { useLocale } from "@/shared/providers";
import { PrimaryButton } from "@/shared/ui/controls/primary-button";
import { WhatsappLogo } from "@/shared/ui/icons";
import { Hint } from "@/shared/ui/primitives/hint";
import type { CartRow, CartService } from "../model/cart-rows";
import { toOrderUrl } from "../model/order-text.format";

type OrderButtonProps = {
  rows: CartRow[];
  service: CartService | null;
  phone: string;
  // Цены только что с сервера. Со старыми заказ не отправляем
  isFresh: boolean;
};

export const OrderButton = ({ rows, service, phone, isFresh }: OrderButtonProps) => {
  const { dictionary, currency } = useLocale();

  return (
    <>
      {isFresh ? (
        <PrimaryButton
          href={toOrderUrl(phone, { rows, service }, dictionary, currency)}
          target="_blank"
          icon={<WhatsappLogo size={ICON_SIZE.large} />}
        >
          {dictionary.order}
        </PrimaryButton>
      ) : (
        <PrimaryButton isDisabled>{dictionary.loading}</PrimaryButton>
      )}
      <Hint>{dictionary.orderHint}</Hint>
    </>
  );
};
