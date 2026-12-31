import axios from "axios";
import { env } from "@/shared/config/env";

let refreshing: Promise<unknown> | null = null;

// Новый access token. Страница отправляет несколько запросов сразу, а обновление на всех одно
export const refreshSession = () => {
  refreshing ??= axios.post(`${env.apiUrl}/secret/auth/refresh`, null, { withCredentials: true }).finally(() => {
    refreshing = null;
  });
  return refreshing;
};
