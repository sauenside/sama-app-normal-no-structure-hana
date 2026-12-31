import type { z } from "zod";
import { ApiError, request } from "./request";

// Адрес не подошёл или записи нет
const MISSING_STATUSES = [400, 404];

// Одна запись; null — её нет или админ её скрыл
export const requestOne = async <T>(path: string, schema: z.ZodType<T>, params: Record<string, string>) => {
  try {
    return await request(path, schema, params);
  } catch (error) {
    if (error instanceof ApiError && MISSING_STATUSES.includes(error.status)) return null;
    throw error;
  }
};
