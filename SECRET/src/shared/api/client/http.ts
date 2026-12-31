import axios, { isAxiosError } from "axios";
import { env } from "@/shared/config/env";
import { ROUTES } from "@/shared/config/routes";
import { parseApiError } from "../schemas";
import { refreshSession } from "./refresh-session";

export const http = axios.create({
  // Панель обращается только к закрытой части API
  baseURL: `${env.apiUrl}/secret`,
  // Вход лежит в httpOnly-cookie
  withCredentials: true,
});

const isUnauthorized = (error: unknown) => parseApiError(error)?.code === "UNAUTHORIZED";

// Access token живёт 15 минут: обновляем его и повторяем запрос, человек этого не замечает.
// Вход закончился совсем — открываем страницу входа, а с неё вернёмся сюда же
http.interceptors.response.use(undefined, async (error: unknown) => {
  if (!isAxiosError(error) || !error.config || !isUnauthorized(error)) throw error;

  try {
    await refreshSession();
  } catch (refreshError) {
    if (isUnauthorized(refreshError)) {
      window.location.assign(ROUTES.login(`${window.location.pathname}${window.location.search}`));
    }
    throw refreshError;
  }
  // Без перехватчика: второй раз подряд не обновляем
  return axios.request(error.config);
});
