import { useEffect, useRef, useState } from "react";
import { setHeaderHidden } from "@/shared/lib/header-visibility";
import { prefersReducedMotion } from "@/shared/lib/reduced-motion";

// Что двигает страницу руками; прокрутка от нажатия на кнопку сюда не попадает
const MANUAL_SCROLL_EVENTS = ["wheel", "touchmove", "pointerdown", "keydown"] as const;

export const toSectionId = (id: string) => `section-${id}`;

const findSection = (id: string) => document.getElementById(toSectionId(id));

// Последние разделы до полосы не доезжают: страница кончается раньше. Поэтому на последнем экране
// граница плавно опускается от полосы к низу, и каждый раздел успевает подсветиться
const getLine = (bar: HTMLElement) => {
  const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
  const distance = scrollHeight - clientHeight;
  const range = Math.min(distance, clientHeight);
  const progress = range > 0 ? Math.max(0, 1 - (distance - scrollTop) / range) : 0;
  const start = bar.getBoundingClientRect().bottom;
  return start + progress * (clientHeight - start);
};

// Прокрутка к разделу по кнопке и раздел, который сейчас на экране.
// barRef — прилипшая полоса с кнопками: раздел считается открытым, когда его начало дошло до границы под ней
export const useSectionScroll = (ids: string[]) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const idsRef = useRef(ids);
  idsRef.current = ids;
  // Пока страница едет к нажатому разделу, по пути не подсвечиваются остальные
  const isJumping = useRef(false);

  useEffect(() => {
    const stopJumping = () => {
      isJumping.current = false;
    };

    const onScroll = () => {
      const bar = barRef.current;
      if (isJumping.current || !bar) return;

      const line = getLine(bar);
      const reached = idsRef.current.filter((id) => {
        const section = findSection(id);
        return section && section.getBoundingClientRect().top <= line;
      });
      setActiveId(reached.at(-1) ?? null);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    for (const name of MANUAL_SCROLL_EVENTS) window.addEventListener(name, stopJumping, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      for (const name of MANUAL_SCROLL_EVENTS) window.removeEventListener(name, stopJumping);
    };
  }, []);

  const scrollToSection = (id: string) => {
    isJumping.current = true;
    setActiveId(id);

    const section = findSection(id);
    if (!section || !barRef.current) return;
    // Вниз поедем уже без шапки, вверх с ней. Прячем заранее: от неё зависит, где раздел остановится
    setHeaderHidden(section.getBoundingClientRect().top > barRef.current.getBoundingClientRect().bottom);
    section.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return { activeId, barRef, scrollToSection };
};
