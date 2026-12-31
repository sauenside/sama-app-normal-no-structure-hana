import type { LucideIcon } from "lucide-react";
import { THUMB_ICON_SIZE, Thumb, type ThumbSize } from "@/shared/ui/primitives/thumb";
import type { Appearance } from "../../model/schemas";
import { MediaThumb } from "../media-thumb";

type AppearanceThumbProps = Appearance & {
  size?: ThumbSize;
  // Значок сущности, когда оформления нет
  icon: LucideIcon;
};

// Оформление записи квадратом: эмодзи, картинка или значок сущности
export const AppearanceThumb = ({ mediaType, emoji, picture, size = "sm", icon: Icon }: AppearanceThumbProps) => {
  if (mediaType === "EMOJI" && emoji) return <Thumb size={size}>{emoji}</Thumb>;

  return (
    <MediaThumb
      media={mediaType === "PICTURE" ? picture : null}
      size={size}
      fallback={<Icon size={THUMB_ICON_SIZE[size]} />}
    />
  );
};
