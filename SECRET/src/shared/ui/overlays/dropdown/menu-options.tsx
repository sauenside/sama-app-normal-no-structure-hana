import { useState, type ReactNode } from "react";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary } from "@/shared/i18n";
import { Hint } from "../../primitives/hint";
import { MenuScroll } from "./menu-scroll";
import { MenuSearch } from "./menu-search";

// Короткий список виден целиком, поиск ему не нужен
const SEARCH_FROM = 8;

type MenuOptionsProps<T> = {
  options: readonly T[];
  // По какому тексту искать
  getText: (option: T) => string;
  // Подсказка в поле поиска
  placeholder: string;
  // Если выбирать не из чего
  emptyText?: string;
  // Пункты над списком, например «без компонента»
  before?: ReactNode;
  // Пункт MenuItem
  children: (option: T) => ReactNode;
};

// Записи для выбора в меню, длинный список — с поиском. Закрыли меню — набранный поиск сбросился
export const MenuOptions = <T,>({
  options,
  getText,
  placeholder,
  emptyText,
  before,
  children,
}: MenuOptionsProps<T>) => {
  const common = useDictionary(commonDictionary);
  const [search, setSearch] = useState("");
  // Решаем при открытии: пока меню открыто, список может укоротиться, а поле с текстом исчезать не должно
  const [hasSearch] = useState(options.length >= SEARCH_FROM);
  const query = search.trim().toLowerCase();
  const found = options.filter((option) => getText(option).toLowerCase().includes(query));

  return (
    <>
      {hasSearch && <MenuSearch value={search} placeholder={placeholder} onChange={setSearch} />}
      {before}
      <MenuScroll>{found.map(children)}</MenuScroll>
      {found.length === 0 && <Hint>{(options.length === 0 && emptyText) || common.notFound}</Hint>}
    </>
  );
};
