import type { Locale } from "@/shared/config/locale";

// Ключи кэша React Query для одного ресурса: после любого изменения достаточно сбросить keys.all
export const createQueryKeys = <TQuery>(resource: string) => {
  const all = [resource] as const;

  return {
    all,
    // Язык в ключе: на другом языке другой порядок названий
    list: (query: TQuery, locale: Locale) => [...all, "list", query, locale] as const,
    detail: (id: string) => [...all, "detail", id] as const,
    // Свои запросы ресурса, например metrics или roots у категорий
    extra: (name: string, ...params: unknown[]) => [...all, name, ...params] as const,
  };
};

export type QueryKeys<TQuery> = ReturnType<typeof createQueryKeys<TQuery>>;
