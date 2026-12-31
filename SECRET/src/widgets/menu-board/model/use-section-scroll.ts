import { useEffect, useRef, useState } from "react";

// Что двигает страницу руками; прокрутка от нажатия на кнопку сюда не попадает
const MANUAL_SCROLL_EVENTS = ["wheel", "touchmove", "pointerdown", "keydown"] as const;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const toSectionId = (id: string) => `section-${id}`;

// Последние разделы до полосы не доезжают: страница кончается раньше. Поэтому на последнем экране
// граница плавно опускается от полосы к низу, и каждый раздел успевает подсветиться
const getLine = (page: HTMLElement, bar: HTMLElement) => {
  const distance = page.scrollHeight - page.clientHeight;
  const range = Math.min(distance, page.clientHeight);
  const left = distance - page.scrollTop;
  const progress = range > 0 ? Math.max(0, 1 - left / range) : 0;
  const start = bar.getBoundingClientRect().bottom;
  return start + progress * (page.getBoundingClientRect().bottom - start);
};

const findSection = (id: string) => document.getElementById(toSectionId(id));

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

    const onScroll = ({ target }: Event) => {
      const bar = barRef.current;
      if (isJumping.current || !bar || !(target instanceof HTMLElement)) return;
      // Ряды внутри страницы тоже прокручиваются, но вбок
      if (!target.contains(bar)) return;

      const line = getLine(target, bar);
      const reached = idsRef.current.filter((id) => {
        const section = findSection(id);
        return section && section.getBoundingClientRect().top <= line;
      });
      setActiveId(reached.at(-1) ?? null);
    };

    // Захват: событие scroll не всплывает
    document.addEventListener("scroll", onScroll, true);
    for (const name of MANUAL_SCROLL_EVENTS) document.addEventListener(name, stopJumping, { passive: true });

    return () => {
      document.removeEventListener("scroll", onScroll, true);
      for (const name of MANUAL_SCROLL_EVENTS) document.removeEventListener(name, stopJumping);
    };
  }, []);

  const scrollToSection = (id: string) => {
    isJumping.current = true;
    setActiveId(id);
    findSection(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return { activeId, barRef, scrollToSection };
};
