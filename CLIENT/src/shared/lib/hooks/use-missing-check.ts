import { useRef, useState } from "react";
import { flushSync } from "react-dom";

// Обязательное не заполнено: подсвечиваем после первой попытки и подводим к первому такому месту.
// Сами места помечают себя классом is-missing
export const useMissingCheck = <T extends HTMLElement>() => {
  const containerRef = useRef<T>(null);
  const [isChecked, setIsChecked] = useState(false);

  const showMissing = () => {
    flushSync(() => setIsChecked(true));
    containerRef.current?.querySelector(".is-missing")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return { containerRef, isChecked, showMissing };
};
