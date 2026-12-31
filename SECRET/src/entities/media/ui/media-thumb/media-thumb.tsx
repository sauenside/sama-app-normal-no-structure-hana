import type { ReactNode } from "react";
import { Image as ImageIcon } from "lucide-react";
import { THUMB_ICON_SIZE, Thumb, type ThumbSize } from "@/shared/ui/primitives/thumb";
import type { Media } from "../../model/schemas";

type MediaThumbProps = {
  media: Media | null;
  size?: ThumbSize;
  // Что показать, когда картинки нет; по умолчанию — значок картинки
  fallback?: ReactNode;
};

// Загруженная картинка записи: маленькой хватает миниатюры
export const MediaThumb = ({ media, size = "sm", fallback }: MediaThumbProps) => (
  <Thumb size={size} imageUrl={media ? (size === "sm" ? media.urls.thumb : media.urls.card) : undefined}>
    {!media && (fallback ?? <ImageIcon size={THUMB_ICON_SIZE[size]} />)}
  </Thumb>
);
