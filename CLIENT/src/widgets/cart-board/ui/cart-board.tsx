"use client";

import { useEffect } from "react";
import { Plus } from "lucide-react";
import { useCartStore } from "@/entities/cart";
import { ProductStrip, useProductsByIds, type ProductListItem } from "@/entities/product";
import { ProductAction } from "@/features/add-to-cart";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { formatText } from "@/shared/lib/formatters";
import { useIsClient } from "@/shared/lib/hooks";
import { useLocale } from "@/shared/providers";
import { PrimaryButton } from "@/shared/ui/controls/primary-button";
import { PageLink } from "@/shared/ui/primitives/page-link";
import { EmptyPage } from "@/shared/ui/templates/empty-page";
import { MessagePage } from "@/shared/ui/templates/message-page";
import { Page, PageHeader, PageSection } from "@/shared/ui/templates/page";
import { findKnown, toCartRows } from "../model/cart-rows";
import { useRequestedIds } from "../model/use-requested-ids";
import { CartItem } from "./cart-item";
import { CartTotal } from "./cart-total";
import "./cart-board.css";

type CartBoardProps = {
  // Обслуживание в процентах, null — не берут или не показывают
  serviceCharge: number | null;
  // Куда уходит заказ, null — заказать на сайте нельзя
  orderPhone: string | null;
  // Что ещё предложить
  suggestions: ProductListItem[];
};

const SUGGESTIONS_COUNT = 10;

// По нему кнопка «очистить» находит своё окошко
const CLEAR_POPOVER_ID = "cart-board-clear-popover";

export const CartBoard = ({ serviceCharge, orderPhone, suggestions }: CartBoardProps) => {
  const { locale, dictionary, toPath } = useLocale();
  const isClient = useIsClient();
  const { lines, known, setKnown, clear } = useCartStore();
  const {
    data: products,
    isError,
    isPlaceholderData,
    refetch,
  } = useProductsByIds(useRequestedIds(lines), findKnown(lines, known, locale));

  useEffect(() => {
    if (products && !isPlaceholderData) setKnown({ locale, items: products });
  }, [products, isPlaceholderData, locale, setKnown]);

  if (isClient && lines.length === 0) {
    return (
      <Page>
        <PageHeader title={dictionary.cart} />
        <EmptyPage title={dictionary.cartEmpty} text={dictionary.cartEmptyText} />
      </Page>
    );
  }

  if (!products) {
    return (
      <Page>
        <PageHeader title={dictionary.cart} />
        {isError ? (
          <MessagePage
            title={dictionary.cartError}
            text={dictionary.errorText}
            action={<PrimaryButton onClick={() => void refetch()}>{dictionary.retry}</PrimaryButton>}
          />
        ) : (
          <MessagePage title={dictionary.loading} />
        )}
      </Page>
    );
  }

  // Строка, о продукте которой ещё ничего не известно, появится вместе с ответом сервера
  const rows = toCartRows(lines, products, dictionary).filter(({ product }) => product || !isPlaceholderData);
  const others = suggestions
    .filter(({ id }) => rows.every(({ line }) => line.productId !== id))
    .slice(0, SUGGESTIONS_COUNT);
  const orderRows = rows.filter(({ isFit }) => isFit);

  return (
    <Page>
      <PageHeader
        title={dictionary.cart}
        action={
          <button type="button" className="cart-board-clear" popoverTarget={CLEAR_POPOVER_ID}>
            {formatText(dictionary.clear)}
          </button>
        }
      />
      {/* Нажатие мимо и клавиша Esc закрывают его сами, это делает браузер */}
      <div id={CLEAR_POPOVER_ID} className="cart-board-clear-popover" popover="auto">
        <div className="cart-board-clear-title">{formatText(dictionary.clearCart)}</div>
        <PrimaryButton onClick={clear}>{dictionary.clear}</PrimaryButton>
      </div>
      <div className="cart-board">
        <div className="cart-board-items">
          {rows.map((row) => (
            <CartItem key={row.line.id} row={row} />
          ))}
          <PageLink href={toPath(ROUTES.menu)} className="cart-board-add">
            <Plus size={ICON_SIZE.medium} />
            {formatText(dictionary.addMore)}
          </PageLink>
        </div>
        {orderRows.length > 0 && (
          <CartTotal
            rows={orderRows}
            serviceCharge={serviceCharge}
            orderPhone={orderPhone}
            isFresh={!isPlaceholderData}
          />
        )}
      </div>
      {others.length > 0 && (
        <PageSection title={dictionary.addToOrder}>
          <ProductStrip products={others} Action={ProductAction} />
        </PageSection>
      )}
    </Page>
  );
};
