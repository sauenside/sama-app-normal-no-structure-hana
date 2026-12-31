import type { ReactNode } from "react";
import "./thumb.css";

// fill — на всю ширину места, где стоит
export type ThumbSize = "sm" | "md" | "lg" | "fill";

// Размер значка внутри квадрата
export const THUMB_ICON_SIZE: Record<ThumbSize, number> = { sm: 15, md: 20, lg: 20, fill: 30 };

type ThumbProps = {
  size: ThumbSize;
  imageUrl?: string;
  // Значок или эмодзи, когда картинки нет
  children?: ReactNode;
};

// Квадрат рядом с названием. Картинка декоративная: alt не нужен, поэтому это фон div, а не img
export const Thumb = ({ size, imageUrl, children }: ThumbProps) => (
  <div className={`thumb thumb-${size}`} style={imageUrl ? { backgroundImage: `url("${imageUrl}")` } : undefined}>
    {children}
  </div>
);
