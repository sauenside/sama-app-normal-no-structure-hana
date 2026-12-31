import { useState } from "react";
import { commonDictionary } from "@/shared/config/dictionary";
import { useCurrency, useDictionary, useLocale } from "@/shared/i18n";
import { useDelayedValue } from "@/shared/lib/hooks";
import { displayName } from "@/shared/lib/localized";
import { MenuItem, MenuScroll, MenuSearch } from "@/shared/ui/overlays/dropdown";
import { Hint } from "@/shared/ui/primitives/hint";
import { useProductList } from "../api/product.queries";
import { priceLabel } from "../model/price-label";
import type { ProductListItem } from "../model/schemas";
import { productDictionary } from "../dictionary/product.dictionary";
import { ProductThumb } from "./product-thumb";

// Почему продукт нельзя выбрать, например «это набор»
export type GetRefusal = (product: ProductListItem) => string | undefined;

type ProductMenuProps = {
  // Выбранные отмечены галочкой
  selectedIds: string[];
  // Нажатие добавляет продукт, а у выбранного убирает
  onToggle: (product: ProductListItem) => void;
  getRefusal?: GetRefusal;
};

// Содержимое меню выбора продуктов. Их могут быть тысячи, поэтому ищет сервер, а в меню только начало списка
export const ProductMenu = ({ selectedIds, onToggle, getRefusal }: ProductMenuProps) => {
  const locale = useLocale();
  const currency = useCurrency();
  const dictionary = useDictionary(productDictionary);
  const common = useDictionary(commonDictionary);
  const [search, setSearch] = useState("");
  const [draft, changeDraft] = useDelayedValue(search, setSearch);
  const { data, isPending, hasNextPage } = useProductList({
    filters: { search, status: "all", categoryId: "all" },
    sort: { key: "position", order: "asc" },
  });
  const products = data?.pages.flatMap((page) => page.items) ?? [];

  const status = () => {
    if (isPending) return dictionary.picker.loading;
    if (products.length === 0) return search ? common.notFound : dictionary.picker.empty;
    return hasNextPage ? dictionary.picker.hasMore : undefined;
  };
  const statusText = status();

  return (
    <>
      <MenuSearch value={draft} placeholder={dictionary.picker.search} onChange={changeDraft} />
      <MenuScroll>
        {products.map((product) => {
          const refusal = getRefusal?.(product);

          return (
            <MenuItem
              key={product.id}
              checked={selectedIds.includes(product.id)}
              hint={refusal ?? priceLabel(product, locale, currency)}
              disabled={!!refusal}
              onClick={() => onToggle(product)}
            >
              <ProductThumb product={product} />
              {displayName(product, locale)}
            </MenuItem>
          );
        })}
      </MenuScroll>
      {statusText && <Hint>{statusText}</Hint>}
    </>
  );
};
