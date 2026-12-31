import { useMutation, useQueryClient } from "@tanstack/react-query";
import { settingsApi } from "./settings.api";
import { settingsKeys } from "./settings.keys";

// Сохранение по кнопке: после ответа сервера в кэше — сохранённые настройки
export const useUpdateSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: settingsApi.update,
    onSuccess: (settings) => queryClient.setQueryData(settingsKeys.all, settings),
  });
};
