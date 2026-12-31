"use client";

import type { ProductListItem } from "@/entities/product";
import { CartBar } from "@/features/cart-bar";
import { formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { SearchField } from "@/shared/ui/controls/search-field";
import { useMenuStore } from "../model/menu.store";
import { filterByLabel, toLabels } from "../model/product-labels";
import { searchProducts } from "../model/search-products";
import { Cards } from "./cards";
import { Labels } from "./labels";
import "./menu-board.css";

type SearchBoardProps = {
  products: ProductListItem[];
  // Показываем, пока ничего не введено и метка не выбрана
  suggestions: ProductListItem[];
};

// Поиск по всем продуктам, вместе с меткой или по ней одной. Вид карточек тот, что выбран на странице меню
export const SearchBoard = ({ products, suggestions }: SearchBoardProps) => {
  const { dictionary } = useLocale();
  const { search, labelId, setSearch, setLabelId } = useMenuStore();

  const labels = toLabels(products);
  // Выбранную метку могли скрыть, пока сайт открыт
  const activeId = labels.find(({ id }) => id === labelId)?.id;
  const isSearching = search.trim() !== "" || !!activeId;
  const labeled = activeId ? filterByLabel(products, activeId) : products;
  const shown = isSearching ? searchProducts(labeled, search) : suggestions;

  return (
    <div className="menu-board">
      <SearchField
        id="search"
        value={search}
        placeholder={dictionary.searchPlaceholder}
        // Вернулись из продукта к найденному: клавиатура на телефоне не должна его закрывать
        isFocused={!isSearching}
        onChange={setSearch}
      />
      <Labels labels={labels} activeId={activeId} onSelect={setLabelId} />
      {isSearching && shown.length === 0 && (
        <div className="menu-board-message">{formatText(dictionary.nothingFound)}</div>
      )}
      <Cards products={shown} />
      <CartBar />
    </div>
  );
};
