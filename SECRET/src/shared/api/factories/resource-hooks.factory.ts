import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient, type QueryKey } from "@tanstack/react-query";
import { useLocale } from "@/shared/i18n";
import type { ResourceApi, ResourceBulkUpdate } from "./resource-api.factory";
import type { QueryKeys } from "./query-keys.factory";

type ResourceHooksConfig<TItem, TPage, TInput, TQuery, TParams, TPatch> = {
  keys: QueryKeys<TQuery>;
  api: ResourceApi<TItem, TPage, TInput, TParams, TPatch>;
  // Запрос из фильтров и сортировки + курсор порции → параметры api.list
  toParams: (query: TQuery, cursor: string | null) => TParams;
  // Другие ресурсы, в ответах которых есть данные этого: их кэш сбрасывается вместе с ним
  relatedKeys?: readonly QueryKey[];
};

// Хуки React Query для ресурса: список с подгрузкой по скроллу, одна запись и мутации
export const createResourceHooks = <
  TItem,
  TPage extends { nextCursor: string | null },
  TInput,
  TQuery,
  TParams,
  TPatch,
>({
  keys,
  api,
  toParams,
  relatedKeys = [],
}: ResourceHooksConfig<TItem, TPage, TInput, TQuery, TParams, TPatch>) => {
  // Любое изменение затрагивает список, статистику и связанные запросы — сбрасываем весь ресурс
  const useInvalidate = () => {
    const client = useQueryClient();
    return () =>
      Promise.all([keys.all, ...relatedKeys].map((queryKey) => client.invalidateQueries({ queryKey })));
  };

  return {
    useInvalidate,

    useList: (query: TQuery) => {
      const locale = useLocale();
      return useInfiniteQuery({
        queryKey: keys.list(query, locale),
        queryFn: ({ pageParam, signal }) => api.list({ ...toParams(query, pageParam), locale }, signal),
        initialPageParam: null as string | null,
        getNextPageParam: (lastPage: TPage) => lastPage.nextCursor,
        // Пока идёт запрос с новым поиском или фильтром, остаются прежние строки (isPlaceholderData)
        placeholderData: keepPreviousData,
      });
    },

    useDetail: (id: string | null) =>
      useQuery({
        queryKey: keys.detail(id ?? ""),
        queryFn: () => api.getById(id as string),
        enabled: id !== null,
      }),

    useCreate: () => {
      const invalidate = useInvalidate();
      return useMutation({ mutationFn: (input: TInput) => api.create(input), onSuccess: invalidate });
    },

    useUpdate: () => {
      const invalidate = useInvalidate();
      return useMutation({
        mutationFn: ({ id, input }: { id: string; input: TInput }) => api.update(id, input),
        onSuccess: invalidate,
      });
    },

    useBulkUpdate: () => {
      const invalidate = useInvalidate();
      return useMutation({
        mutationFn: (patch: ResourceBulkUpdate<TPatch>) => api.bulkUpdate(patch),
        onSuccess: invalidate,
      });
    },

    useBulkDelete: () => {
      const invalidate = useInvalidate();
      return useMutation({ mutationFn: (ids: string[]) => api.bulkDelete(ids), onSuccess: invalidate });
    },
  };
};
