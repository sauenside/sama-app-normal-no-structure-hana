import type { NextRequest } from "next/server";
import { env } from "@/shared/config/env";

const TIMEOUT = 15_000;

// Передаёт форму из браузера в API и возвращает только код ответа. Адрес покупателя идёт следом:
// предел отправок API считает для каждого отдельно, а не один на весь сайт
export const forward = async (path: string, request: NextRequest) => {
  const response = await fetch(new URL(path, env.apiOrigin), {
    method: request.method,
    headers: {
      "Content-Type": "application/json",
      "X-Forwarded-For": request.headers.get("x-forwarded-for") ?? "",
    },
    body: await request.text(),
    signal: AbortSignal.timeout(TIMEOUT),
  }).catch(() => null);

  return new Response(null, { status: response?.status ?? 502 });
};
