import { useEffect, useRef } from "react";

// Ряд, который листается вбок: выбранный элемент с классом is-active сам выезжает к середине
export const useActiveScroll = (activeId?: string | null) => {
  const stripRef = useRef<HTMLDivElement>(null);

  // Не scrollIntoView: он остановил бы прокрутку страницы, которая едет к разделу
  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector<HTMLElement>(".is-active");
    if (strip && active)
      strip.scrollTo({
        left: active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2,
      });
  }, [activeId]);

  return stripRef;
};
