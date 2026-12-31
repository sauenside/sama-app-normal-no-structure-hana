import { toLineId, useCartStore } from "@/entities/cart";
import { useLoadProduct, type ProductListItem } from "@/entities/product";
import { useLocale } from "@/shared/providers";

export type DefaultChoice = NonNullable<ProductListItem["defaultChoice"]>;

// Сколько продукта в корзине с выбором по умолчанию. С другим выбором это другая строка корзины
export const useCardQuantity = ({ id, unit }: ProductListItem, choice: DefaultChoice) => {
  const { locale } = useLocale();
  const loadProduct = useLoadProduct();
  const lineId = toLineId(id, choice);
  const quantity = useCartStore(({ lines }) => lines.find((line) => line.id === lineId)?.quantity ?? 0);

  // Действия берём из хранилища при нажатии: иначе карточка обновлялась бы от любой перемены в корзине
  const { add, addKnown, setQuantity, remove } = useCartStore.getState();

  // Продукт целиком догружаем, когда он уже в корзине. Не получилось — корзина загрузит сама
  const remember = async () => {
    const product = await loadProduct(id).catch(() => undefined);
    if (product) addKnown(product, locale);
  };

  return {
    quantity,
    increase: () => {
      add({ productId: id, unit, choice, quantity: 1 });
      if (quantity === 0) void remember();
    },
    decrease: () => (quantity > 1 ? setQuantity(lineId, quantity - 1) : remove(lineId)),
  };
};
