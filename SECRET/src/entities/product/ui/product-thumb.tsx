import { Image as ImageIcon } from "lucide-react";
import { AppearanceThumb } from "@/entities/media/@x/product";
import type { ThumbSize } from "@/shared/ui/primitives/thumb";
import type { ProductRef } from "../model/schemas";

type ProductThumbProps = {
  product: Pick<ProductRef, "mediaType" | "emoji" | "picture">;
  size?: ThumbSize;
};

// Главное фото продукта или его эмодзи
export const ProductThumb = ({ product: { mediaType, emoji, picture }, size }: ProductThumbProps) => (
  <AppearanceThumb mediaType={mediaType} emoji={emoji} picture={picture} size={size} icon={ImageIcon} />
);
