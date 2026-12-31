import type { ReactNode } from "react";
import "./split.css";

type SplitProps = {
  // Без фото текст встаёт слева
  media?: ReactNode;
  children: ReactNode;
};

// Фото и текст рядом, на телефоне друг под другом
export const Split = ({ media, children }: SplitProps) => (
  <div className="split">
    {media}
    {children}
  </div>
);
