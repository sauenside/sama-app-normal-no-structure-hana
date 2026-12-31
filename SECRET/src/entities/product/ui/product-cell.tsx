import { useCurrency, useDictionary, useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { getVisibility } from "@/shared/lib/visibility";
import { TextCell } from "@/shared/ui/primitives/text-cell";
import type { ThumbSize } from "@/shared/ui/primitives/thumb";
import { priceLabel } from "../model/price-label";
import type { ProductRef } from "../model/schemas";
import { productDictionary } from "../dictionary/product.dictionary";
import { ProductThumb } from "./product-thumb";

type ProductCellProps = {
  product: ProductRef;
  size?: ThumbSize;
};

// Продукт строкой в списке другой записи или карточкой в меню
export const ProductCell = ({ product, size }: ProductCellProps) => {
  const locale = useLocale();
  const currency = useCurrency();
  const dictionary = useDictionary(productDictionary);
  const status = getVisibility(product);
  // Цена, а если продукт сейчас не купить, то и почему: «1 200 ₸, нет в наличии»
  const details = [priceLabel(product, locale, currency), status !== "available" && dictionary.statuses[status]]
    .filter(Boolean)
    .join(", ");

  return (
    <TextCell strong hint={details} media={<ProductThumb product={product} size={size} />}>
      {displayName(product, locale)}
    </TextCell>
  );
};
