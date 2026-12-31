import { useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { ColorBadge } from "@/shared/ui/primitives/color-badge";
import type { Label } from "../model/schemas";

type LabelBadgeProps = {
  label: Pick<Label, "nameRu" | "nameKk" | "nameEn" | "emoji" | "color">;
};

// Метка так, как её увидит покупатель
export const LabelBadge = ({ label }: LabelBadgeProps) => {
  const locale = useLocale();

  return (
    <ColorBadge color={label.color} icon={label.emoji}>
      {displayName(label, locale)}
    </ColorBadge>
  );
};
