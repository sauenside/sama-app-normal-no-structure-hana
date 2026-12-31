import type { ReactNode } from "react";
import clsx from "clsx";
import { Hint } from "../hint";
import "./text-cell.css";

type TextCellProps = {
  // Слева от текста, например картинка записи
  media?: ReactNode;
  // Серая строка под текстом
  hint?: string | null;
  // Под текстом, если пояснение не строка, например кружки цветов
  extra?: ReactNode;
  // Название записи: заметнее остальных колонок
  strong?: boolean;
  children: string;
};

// Ячейка таблицы: картинка, текст и пояснение под ним
export const TextCell = ({ media, hint, extra, strong, children }: TextCellProps) => (
  <div className={clsx("text-cell", media && "has-media")}>
    {media}
    <div className="text-cell-content">
      <div className={strong ? "text-cell-strong" : undefined}>{children}</div>
      {hint && <Hint>{hint}</Hint>}
      {extra}
    </div>
  </div>
);
