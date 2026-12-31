import { MediaThumb } from "@/entities/media";
import type { PromotionListItem } from "@/entities/promotion";
import { useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

export const NameCell = ({ promotion }: { promotion: PromotionListItem }) => {
  const locale = useLocale();

  return (
    <TextCell strong media={<MediaThumb media={promotion.picture} />}>
      {displayName(promotion, locale)}
    </TextCell>
  );
};
