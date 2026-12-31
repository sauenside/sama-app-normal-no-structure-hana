import { useEffect, useRef, type RefObject } from "react";
import { flushSync } from "react-dom";
import { moveItem } from "../collections";

type UseDragSortOptions = {
  ids: string[];
  onChange: (ids: string[]) => void;
  enabled: boolean;
};

type Point = { x: number; y: number };

const ITEM_SELECTOR = "[data-sort-id]";

// Мышью тянут сразу, пальцем сначала удерживают: короткое движение прокручивает страницу
const HOLD_MS = 250;
const MOUSE_SHIFT = 5;
const TOUCH_SHIFT = 10;

// У края экрана список прокручивается сам
const EDGE = 60;
const SCROLL_STEP = 10;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const findScroller = (element: HTMLElement | null): HTMLElement | null =>
  !element || /auto|scroll/.test(getComputedStyle(element).overflowY) ? element : findScroller(element.parentElement);

const getScrollStep = (value: number, start: number, end: number) => {
  if (value < start + EDGE) return -SCROLL_STEP;
  return value > end - EDGE ? SCROLL_STEP : 0;
};

// Меняемся местами, когда палец прошёл середину соседа: у края соседи разной ширины прыгали бы туда и обратно
const isPassed = ({ x, y }: Point, slot: DOMRect, target: DOMRect, isForward: boolean) => {
  const isSameRow = Math.abs(slot.top - target.top) < target.height / 2;
  const distance = isSameRow ? x - (target.left + target.width / 2) : y - (target.top + target.height / 2);
  return isForward ? distance > 0 : distance < 0;
};

// Перетаскивание внутри containerRef: элементы с data-sort-id меняются местами, новый порядок уходит в onChange
export const useDragSort = (
  containerRef: RefObject<HTMLElement | null>,
  { ids, onChange, enabled }: UseDragSortOptions,
) => {
  const optionsRef = useRef({ ids, onChange });
  optionsRef.current = { ids, onChange };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !enabled) return;

    const scroller = findScroller(container);
    // Ряд, который сам листается вбок, обрезает всё сверху и снизу: по нему тянем только вбок
    const isStrip = scroller === container;

    let item: HTMLElement | null = null;
    let start: Point = { x: 0, y: 0 };
    let point: Point = { x: 0, y: 0 };
    let grab: Point = { x: 0, y: 0 };
    let isDragging = false;
    let isClickBlocked = false;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;

    // Элемент под пальцем, где бы ни было его место в списке. Возвращает само место
    const follow = (element: HTMLElement) => {
      element.style.translate = "none";
      const slot = element.getBoundingClientRect();
      const top = isStrip ? 0 : point.y - grab.y - slot.top;
      element.style.translate = `${point.x - grab.x - slot.left}px ${top}px`;
      return slot;
    };

    const update = (element: HTMLElement) => {
      const slot = follow(element);
      const others = [...container.querySelectorAll<HTMLElement>(ITEM_SELECTOR)].filter((other) => other !== element);
      const rects = others.map((other) => other.getBoundingClientRect());
      if (rects.length === 0) return;

      // Палец за краем списка: считаем, что он на крайнем элементе
      const all = [slot, ...rects];
      const inside = {
        x: clamp(point.x, Math.min(...all.map(({ left }) => left)), Math.max(...all.map(({ right }) => right))),
        y: clamp(point.y, Math.min(...all.map(({ top }) => top)), Math.max(...all.map(({ bottom }) => bottom))),
      };
      const targetIndex = rects.findIndex(
        ({ left, right, top, bottom }) => inside.x >= left && inside.x <= right && inside.y >= top && inside.y <= bottom,
      );
      if (targetIndex === -1) return;

      const { ids: current, onChange: change } = optionsRef.current;
      const from = current.indexOf(element.dataset.sortId ?? "");
      const to = current.indexOf(others[targetIndex].dataset.sortId ?? "");
      if (from === -1 || to === -1 || !isPassed(inside, slot, rects[targetIndex], to > from)) return;

      // Сразу, а не со следующей отрисовкой: место элемента уже другое, и он должен остаться под пальцем
      flushSync(() => change(moveItem(current, from, to)));
      follow(element);
    };

    const scrollAtEdge = () => {
      if (!item || !scroller) return;
      const { left, right, top, bottom } = scroller.getBoundingClientRect();
      if (isStrip) scroller.scrollBy(getScrollStep(point.x, left, right), 0);
      else scroller.scrollBy(0, getScrollStep(point.y, top, bottom));
      update(item);
      frame = requestAnimationFrame(scrollAtEdge);
    };

    const startDrag = () => {
      if (!item) return;
      isDragging = true;
      isClickBlocked = true;
      const { left, top } = item.getBoundingClientRect();
      grab = { x: start.x - left, y: start.y - top };
      item.classList.add("is-dragged");
      frame = requestAnimationFrame(scrollAtEdge);
    };

    const stop = () => {
      clearTimeout(holdTimer);
      cancelAnimationFrame(frame);
      item?.classList.remove("is-dragged");
      if (item) item.style.translate = "";
      item = null;
      isDragging = false;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return;
      stop();
      isClickBlocked = false;
      item = event.target.closest<HTMLElement>(ITEM_SELECTOR);
      start = { x: event.clientX, y: event.clientY };
      point = start;
      if (event.pointerType !== "mouse") holdTimer = setTimeout(startDrag, HOLD_MS);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!item || !event.isPrimary) return;
      point = { x: event.clientX, y: event.clientY };
      if (isDragging) return;
      const shift = Math.hypot(point.x - start.x, point.y - start.y);
      if (event.pointerType !== "mouse" && shift > TOUCH_SHIFT) stop();
      if (event.pointerType === "mouse" && shift > MOUSE_SHIFT) startDrag();
    };

    // Пока тянут, палец не прокручивает страницу
    const onTouchMove = (event: TouchEvent) => {
      if (isDragging) event.preventDefault();
    };

    // Отпустили после перетаскивания: это не нажатие
    const onClick = (event: MouseEvent) => {
      if (!isClickBlocked) return;
      event.preventDefault();
      event.stopPropagation();
    };

    // Свои меню по долгому нажатию и перетаскивание картинок в браузере мешают
    const onNative = (event: Event) => event.preventDefault();

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    container.addEventListener("click", onClick, true);
    container.addEventListener("contextmenu", onNative);
    container.addEventListener("dragstart", onNative);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);

    return () => {
      stop();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("click", onClick, true);
      container.removeEventListener("contextmenu", onNative);
      container.removeEventListener("dragstart", onNative);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [containerRef, enabled]);
};
