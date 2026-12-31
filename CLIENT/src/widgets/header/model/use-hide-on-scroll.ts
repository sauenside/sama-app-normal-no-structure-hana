import { useEffect } from "react";
import { setHeaderHidden } from "@/shared/lib/header-visibility";

// Меньше — дрожание пальца, а не прокрутка
const MIN_DISTANCE = 5;

// Пока до верха страницы ближе, шапка на месте
const TOP_AREA = 60;

// Страницу листают вниз, шапка уезжает, потянули вверх, и она возвращается
export const useHideOnScroll = () => {
  useEffect(() => {
    let previousTop = window.scrollY;

    const onScroll = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      // iPhone тянет страницу дальше края и отпускает обратно, это не прокрутка вверх
      const top = Math.min(Math.max(window.scrollY, 0), scrollHeight - clientHeight);

      if (top <= TOP_AREA) setHeaderHidden(false);
      else if (Math.abs(top - previousTop) < MIN_DISTANCE) return;
      else setHeaderHidden(top > previousTop);

      previousTop = top;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
};
