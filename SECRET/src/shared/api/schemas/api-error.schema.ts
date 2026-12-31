import { isAxiosError } from "axios";
import { z } from "zod";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";

const apiErrorSchema = z.object({
  statusCode: z.number().int(),
  code: z.string(),
  message: z.string(),
  fields: z.record(z.string(), z.string()).optional(),
});

export type ApiError = z.infer<typeof apiErrorSchema>;

// Тексты по коду ошибки; сущности передают свои коды поверх общих
export type ApiErrorMessages = Partial<Record<string, string>>;

// Ответ API с ошибкой или null, если ошибка не от API
export const parseApiError = (error: unknown): ApiError | null => {
  if (!isAxiosError(error)) return null;
  const parsed = apiErrorSchema.safeParse(error.response?.data);
  return parsed.success ? parsed.data : null;
};

// Текст ошибки для пользователя: по коду из ответа API или из Error, без кода общий
export const getApiErrorMessage = (error: unknown, locale: Locale, messages: ApiErrorMessages = {}) => {
  const { errors, networkError, unknownError } = commonDictionary[locale];
  const known: ApiErrorMessages = { ...errors, ...messages };

  if (isAxiosError(error)) {
    if (!error.response) return networkError;
    return known[parseApiError(error)?.code ?? ""] ?? unknownError;
  }
  return error instanceof Error ? (known[error.message] ?? unknownError) : unknownError;
};
