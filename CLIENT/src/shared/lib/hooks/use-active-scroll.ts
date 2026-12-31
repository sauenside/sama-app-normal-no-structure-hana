import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/shared/lib/reduced-motion";

// Ряд, который листается вбок: выбранный элемент с классом is-active сам плавно выезжает к середине
export const useActiveScroll = (activeId?: string | null) => {
  const stripRef = useRef<HTMLDivElement>(null);
  const previousId = useRef(activeId);

  // Не scrollIntoView: он остановил бы прокрутку страницы, которая едет к разделу
  useEffect(() => {
    // Страница только открылась: ряд сразу стоит на месте
    const isOpening = previousId.current === activeId;
    previousId.current = activeId;

    const strip = stripRef.current;
    const active = strip?.querySelector<HTMLElement>(".is-active");
    if (strip && active)
      strip.scrollTo({
        left: active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2,
        behavior: isOpening || prefersReducedMotion() ? "auto" : "smooth",
      });
  }, [activeId]);

  return stripRef;
};
