import { getDefaultBusiness } from "@/entities/business";
import { getSuggestedProducts } from "@/entities/product";
import { getSettings } from "@/entities/settings";
import { getPageMetadata } from "@/features/page-metadata";
import { ROUTES } from "@/shared/config/routes";
import { getDictionary, getLocale } from "@/shared/i18n";
import { QueryProvider } from "@/shared/providers";
import { CartBoard } from "@/widgets/cart-board";

// С запасом: те, что уже в корзине, браузер уберёт
const SUGGESTIONS_COUNT = 20;

// У каждого своя корзина, в поиске она не нужна
export const generateCartMetadata = async () =>
  getPageMetadata({ path: ROUTES.cart, title: (await getDictionary()).cart, isIndexed: false });

export const CartRoute = async () => {
  const locale = await getLocale();
  const [business, suggestions, { orderPhone, acceptsOrders }] = await Promise.all([
    getDefaultBusiness(locale),
    getSuggestedProducts(locale, SUGGESTIONS_COUNT),
    getSettings(),
  ]);

  return (
    <QueryProvider>
      <CartBoard
        serviceCharge={business?.serviceCharge ?? null}
        orderPhone={acceptsOrders ? orderPhone : null}
        suggestions={suggestions}
      />
    </QueryProvider>
  );
};
