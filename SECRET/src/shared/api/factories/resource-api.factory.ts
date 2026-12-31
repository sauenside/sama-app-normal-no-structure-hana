import type { z } from "zod";
import type { Locale } from "@/shared/config/locale";
import type { Visibility } from "@/shared/lib/visibility";
import { http } from "../client";
import { bulkResultSchema, type BulkResult } from "../schemas";

// Обычно массово меняется видимость: показать, скрыть, открыть или закрыть доступ
export type ResourceBulkUpdate<TPatch = Partial<Visibility>> = { ids: string[] } & TPatch;

export type ResourceApi<TItem, TPage, TInput, TParams, TPatch = Partial<Visibility>> = {
  // locale — язык, на котором сортируются названия; signal отменяет запрос, ответ на который уже не нужен
  list: (params: TParams & { locale?: Locale }, signal: AbortSignal) => Promise<TPage>;
  getById: (id: string) => Promise<TItem>;
  create: (input: TInput) => Promise<TItem>;
  update: (id: string, input: TInput) => Promise<TItem>;
  bulkUpdate: (patch: ResourceBulkUpdate<TPatch>) => Promise<BulkResult>;
  bulkDelete: (ids: string[]) => Promise<BulkResult>;
};

type ResourceApiConfig<TItem, TPage, TParams> = {
  path: string;
  itemSchema: z.ZodType<TItem>;
  pageSchema: z.ZodType<TPage>;
  // Параметры списка → query-строка запроса
  toSearchParams: (params: TParams) => Record<string, unknown>;
};

// Стандартный CRUD по REST; каждый ответ проверяется zod-схемой
export const createResourceApi = <TItem, TPage, TInput, TParams, TPatch = Partial<Visibility>>({
  path,
  itemSchema,
  pageSchema,
  toSearchParams,
}: ResourceApiConfig<TItem, TPage, TParams>): ResourceApi<TItem, TPage, TInput, TParams, TPatch> => ({
  list: async (params, signal) =>
    pageSchema.parse((await http.get(path, { params: { ...toSearchParams(params), locale: params.locale }, signal })).data),
  getById: async (id) => itemSchema.parse((await http.get(`${path}/${id}`)).data),
  create: async (input) => itemSchema.parse((await http.post(path, input)).data),
  update: async (id, input) => itemSchema.parse((await http.patch(`${path}/${id}`, input)).data),
  bulkUpdate: async (patch) => bulkResultSchema.parse((await http.patch(`${path}/bulk`, patch)).data),
  bulkDelete: async (ids) => bulkResultSchema.parse((await http.delete(`${path}/bulk`, { data: { ids } })).data),
});
