import { Image as ImageIcon } from "lucide-react";
import type { Media } from "@/shared/api/schemas";
import { ICON_SIZE } from "@/shared/config/icon";
import "./thumb.css";

// sm, md и lg — квадрат рядом с названием, fill — на всю ширину карточки, hero — главное фото страницы,
// wide — шире, чем выше: карточка новости
type ThumbSize = "sm" | "md" | "lg" | "fill" | "hero" | "wide";

// Какой размер фото скачивать
const PICTURE_SIZE = { sm: "thumb", md: "thumb", lg: "card", fill: "card", hero: "full", wide: "card" } as const;

type ThumbProps = {
  media: Media;
  size: ThumbSize;
  // Для поиска по картинкам и тех, у кого фото не загрузилось
  alt: string;
  // Самое большое фото страницы: грузится первым, не дожидаясь прокрутки
  isMain?: boolean;
};

// Квадрат с фото, эмодзи или значком, если ничего не выбрано. Фото за краем экрана грузится при прокрутке
export const Thumb = ({ media: { mediaType, emoji, picture }, size, alt, isMain }: ThumbProps) => {
  const url = mediaType === "PICTURE" && picture?.urls[PICTURE_SIZE[size]];

  return (
    <div className={`thumb thumb-${size}`}>
      {url ? (
        <img src={url} alt={alt} loading={isMain ? "eager" : "lazy"} fetchPriority={isMain ? "high" : "auto"} />
      ) : (
        (mediaType === "EMOJI" && emoji) || <ImageIcon size={ICON_SIZE.large} />
      )}
    </div>
  );
};
