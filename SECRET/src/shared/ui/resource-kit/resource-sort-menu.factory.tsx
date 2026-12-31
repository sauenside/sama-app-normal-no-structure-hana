"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary, useLocale, type Dictionaries } from "@/shared/i18n";
import type { SortStore } from "@/shared/lib/stores";
import { Dropdown, MenuItem, MenuSection, MenuSeparator } from "../overlays/dropdown";

type ResourceSortMenuConfig<K extends string> = {
  useStore: SortStore<K>;
  keys: readonly K[];
  // Подписи своих ключей, например «цена» у продукта; общие есть в общем словаре
  dictionary?: Dictionaries<{ sort: Partial<Record<K, string>> }>;
};

export const createResourceSortMenu = <K extends string>({ useStore, keys, dictionary }: ResourceSortMenuConfig<K>) => {
  const ResourceSortMenu = () => {
    const locale = useLocale();
    const common = useDictionary(commonDictionary);
    const { key, order, setKey, setOrder } = useStore();
    const labels: Partial<Record<string, string>> = { ...common.sort, ...dictionary?.[locale].sort };

    return (
      <Dropdown label={labels[key]} icon={<ArrowUpDown size={ICON_SIZE.medium} />}>
        {(close) => (
          <>
            <MenuSection>{common.sortBy}</MenuSection>
            {keys.map((option) => (
              <MenuItem
                key={option}
                checked={key === option}
                onClick={() => {
                  setKey(option);
                  close();
                }}
              >
                {labels[option]}
              </MenuItem>
            ))}
            <MenuSeparator />
            <MenuItem
              checked={order === "asc"}
              onClick={() => {
                setOrder("asc");
                close();
              }}
            >
              <ArrowUp size={ICON_SIZE.small} />
              {common.ascending}
            </MenuItem>
            <MenuItem
              checked={order === "desc"}
              onClick={() => {
                setOrder("desc");
                close();
              }}
            >
              <ArrowDown size={ICON_SIZE.small} />
              {common.descending}
            </MenuItem>
          </>
        )}
      </Dropdown>
    );
  };

  return ResourceSortMenu;
};
