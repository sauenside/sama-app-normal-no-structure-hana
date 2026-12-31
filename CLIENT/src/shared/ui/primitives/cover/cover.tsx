import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import type { Picture } from "@/shared/api/schemas";
import { getTextColor, getTone } from "@/shared/lib/color";
import "./cover.css";

type CoverProps = {
  // Свои размеры и шрифты блока
  className: string;
  picture: Picture | null;
  alt: string;
  // Цвет, который выбрал админ
  color?: string | null;
  // Номер спокойного цвета, если админ свой не выбрал
  tone: number;
  // Главный блок страницы: крупнее, фото в полном размере и грузится первым
  isMain?: boolean;
  children: ReactNode;
};

// Под текстом на фото. Чёрный прозрачнее: белый текст на нём читается и так
const toShade = (color?: string | null) =>
  color ? `color-mix(in srgb, ${color} 85%, transparent)` : "rgb(0 0 0 / 60%)";

// Текст внизу блока, позади него фото или цвет
export const Cover = ({ className, picture, alt, color, tone, isMain, children }: CoverProps) => (
  <div
    className={clsx("cover", className, isMain && "is-main", picture && "has-picture")}
    style={
      {
        color: color ? getTextColor(color) : undefined,
        background: color ?? getTone(tone),
        "--shade": toShade(color),
      } as CSSProperties
    }
  >
    {picture && (
      <img
        className="cover-picture"
        src={isMain ? picture.urls.full : picture.urls.card}
        alt={alt}
        loading={isMain ? "eager" : "lazy"}
        fetchPriority={isMain ? "high" : "auto"}
      />
    )}
    <div className="cover-content">{children}</div>
  </div>
);
