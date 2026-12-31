import { useEffect, useRef, useState } from "react";

const DELAY = 300;

// Текст поля, который уходит наружу не на каждую букву, а через паузу после последней; очистка — сразу.
// Наружу уходит текст без пробелов по краям: пробел в конце не меняет запрос
export const useDelayedValue = (value: string, onChange: (value: string) => void) => {
  const [draft, setDraft] = useState(value);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Значение сменили снаружи, например сбросили фильтры: поле показывает новое, набранное не отправляется
  useEffect(() => {
    clearTimeout(timer.current);
    setDraft((current) => (current.trim() === value ? current : value));
  }, [value]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (next: string) => {
    setDraft(next);
    clearTimeout(timer.current);
    const text = next.trim();
    if (text) timer.current = setTimeout(() => onChange(text), DELAY);
    else onChange("");
  };

  return [draft, change] as const;
};
