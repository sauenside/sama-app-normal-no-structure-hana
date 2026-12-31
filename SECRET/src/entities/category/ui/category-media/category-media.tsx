import { FolderTree } from "lucide-react";
import { AppearanceThumb, type Appearance } from "@/entities/media/@x/category";
import type { ThumbSize } from "@/shared/ui/primitives/thumb";

export const CategoryMedia = (props: Appearance & { size?: ThumbSize }) => (
  <AppearanceThumb {...props} icon={FolderTree} />
);
