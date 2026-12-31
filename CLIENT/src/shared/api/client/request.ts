import type { z } from "zod";
import { env } from "@/shared/config/env";

// Дольше ждать незачем: покупатель уйдёт раньше
const TIMEOUT = 15_000;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    path: string,
  ) {
    super(`api answered ${status}: ${path}`);
  }
}

// Чтение открытой части API; каждый ответ проверяется zod-схемой
export const request = async <T>(path: string, schema: z.ZodType<T>, params: Record<string, string> = {}) => {
  const url = new URL(path, env.apiOrigin);
  url.search = new URLSearchParams(params).toString();

  const load = () => fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT) });

  // Разовый сбой, например база не успела ответить: пробуем ещё раз, а не показываем покупателю ошибку
  const first = await load();
  const response = first.status >= 500 ? await load() : first;
  if (!response.ok) throw new ApiError(response.status, path);

  return schema.parse(await response.json());
};
