"use client";

import { useDictionary, type Dictionaries } from "@/shared/i18n";
import { useDelayedValue } from "@/shared/lib/hooks";
import type { FiltersStore, FiltersValue } from "@/shared/lib/stores";
import { SearchField } from "../controls/search-field";

type ResourceSearchConfig<F extends FiltersValue> = {
  useStore: FiltersStore<F>;
  id: string;
  dictionary: Dictionaries<{ searchPlaceholder: string }>;
};

// Поиск, привязанный к хранилищу фильтров ресурса: в хранилище, а значит и в запрос, текст попадает после паузы
export const createResourceSearch = <F extends FiltersValue>({ useStore, id, dictionary }: ResourceSearchConfig<F>) => {
  const ResourceSearch = () => {
    const { searchPlaceholder } = useDictionary(dictionary);
    const search = useStore((state) => state.search);
    const setFilter = useStore((state) => state.setFilter);
    const [text, setText] = useDelayedValue(search, (value) => setFilter("search", value as F["search"]));

    return <SearchField id={id} value={text} placeholder={searchPlaceholder} onChange={setText} />;
  };

  return ResourceSearch;
};
