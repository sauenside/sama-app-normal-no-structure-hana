"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { getApiErrorMessage } from "@/shared/api/schemas";
import { commonDictionary } from "@/shared/config/dictionary";
import { useLocale } from "@/shared/i18n";
import { toast } from "@/shared/ui/overlays/toast";

export const QueryProvider = ({ children }: { children: ReactNode }) => {
  const locale = useLocale();

  // Клиент создаётся один раз, а язык могут сменить в настройках
  const localeRef = useRef(locale);
  localeRef.current = locale;

  const [client] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error) => {
            const message = getApiErrorMessage(error, localeRef.current);
            toast.error(commonDictionary[localeRef.current].notLoaded, {
              id: `query-error:${message}`,
              text: message,
            });
          },
        }),
        defaultOptions: {
          queries: { staleTime: 30_000, refetchOnWindowFocus: false },
        },
      }),
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};