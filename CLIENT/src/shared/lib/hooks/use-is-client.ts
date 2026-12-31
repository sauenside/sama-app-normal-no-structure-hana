import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;

// false на сервере и при первой отрисовке: корзина лежит в браузере, сервер про неё не знает
export const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
