import type { ReactNode, Ref } from "react";
import { formatText } from "@/shared/lib/formatters";
import { useActiveScroll } from "@/shared/lib/hooks";
import "./button-row.css";

type ButtonRowProps = {
  ref?: Ref<HTMLDivElement>;
  title: string;
  // Выбранная кнопка сама выезжает к середине ряда
  activeId?: string | null;
  children: ReactNode;
};

// Подпись и ряд кнопок под ней, лишние листаются вбок
export const ButtonRow = ({ ref, title, activeId, children }: ButtonRowProps) => {
  const listRef = useActiveScroll(activeId);

  return (
    <div ref={ref} className="button-row">
      <div className="button-row-title">{formatText(title)}</div>
      <div ref={listRef} className="button-row-list">
        {children}
      </div>
    </div>
  );
};
