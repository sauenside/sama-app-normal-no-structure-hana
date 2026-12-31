import { periodLabel, promotionDictionary, type PromotionListItem } from "@/entities/promotion";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Идёт ли акция и ближайшая важная дата
export const PeriodCell = ({ promotion }: { promotion: PromotionListItem }) => {
  const locale = useLocale();
  const dictionary = useDictionary(promotionDictionary);

  return (
    <TextCell hint={periodLabel(promotion, locale)}>
      {formatText(dictionary.phases[promotion.phase], TEXT_CASE.label)}
    </TextCell>
  );
};
