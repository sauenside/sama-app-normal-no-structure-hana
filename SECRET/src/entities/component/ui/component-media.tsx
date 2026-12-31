import { Puzzle } from "lucide-react";
import { AppearanceThumb, type Appearance } from "@/entities/media/@x/component";
import type { ThumbSize } from "@/shared/ui/primitives/thumb";

export const ComponentMedia = (props: Appearance & { size?: ThumbSize }) => <AppearanceThumb {...props} icon={Puzzle} />;
