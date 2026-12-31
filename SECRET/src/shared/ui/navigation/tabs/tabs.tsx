"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { TEXT_CASE } from "@/shared/config/text-case";
import { formatText } from "@/shared/lib/formatters";
import "./tabs.css";

export type TabItem<T extends string> = {
  value: T;
  label: string;
  // Оранжевая точка: во вкладке есть незаполненные поля
  warning?: boolean;
};

type TabsProps<T extends string> = {
  tabs: ReadonlyArray<TabItem<T>>;
  value: T;
  onChange: (value: T) => void;
};

// Если вкладки не помещаются, ряд листается вбок
export const Tabs = <T extends string>({ tabs, value, onChange }: TabsProps<T>) => {
  const listRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);
  const [hidden, setHidden] = useState({ before: false, after: false });

  // Есть ли вкладки за краями: там ряд затухает
  const measure = () => {
    const list = listRef.current;
    if (!list) return;
    const before = list.scrollLeft > 0;
    // 1px: на экранах с дробным масштабом прокрутка не доходит до точного конца
    const after = list.scrollLeft + list.clientWidth < list.scrollWidth - 1;
    setHidden((current) => (current.before === before && current.after === after ? current : { before, after }));
  };

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [tabs.length]);

  // Открытую вкладку ставим в середину ряда, рядом видны соседние
  useEffect(() => {
    const [list, active] = [listRef.current, activeRef.current];
    if (!list || !active) return;
    const [listBox, activeBox] = [list.getBoundingClientRect(), active.getBoundingClientRect()];
    list.scrollBy({
      left: activeBox.left + activeBox.width / 2 - (listBox.left + listBox.width / 2),
      behavior: "smooth",
    });
  }, [value]);

  return (
    <div
      ref={listRef}
      className={clsx("tabs", hidden.before && "has-before", hidden.after && "has-after")}
      onScroll={measure}
    >
      {tabs.map((tab) => (
        <button
          key={tab.value}
          ref={tab.value === value ? activeRef : undefined}
          type="button"
          className={clsx("tab", value === tab.value && "is-active")}
          onClick={() => onChange(tab.value)}
        >
          {formatText(tab.label, TEXT_CASE.label)}
          {tab.warning && <div className="tab-warning" />}
        </button>
      ))}
    </div>
  );
};
