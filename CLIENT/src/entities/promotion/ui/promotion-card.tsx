import type { Currency } from "@/shared/config/currency";
import type { Dictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { formatText } from "@/shared/lib/formatters";
import { Cover } from "@/shared/ui/primitives/cover";
import { Hint } from "@/shared/ui/primitives/hint";
import type { Promotion } from "../model/promotion.schema";
import { discountLabel, termsLabels } from "../model/terms-label";
import "./promotion-card.css";

type PromotionCardProps = {
  promotion: Promotion;
  // Номер цвета, если админ свой не выбрал
  tone: number;
  // На странице самой акции: крупнее, и фото грузится первым
  isMain?: boolean;
  dictionary: Dictionary;
  locale: Locale;
  currency: Currency;
  timeZone: string;
};

// Скидка крупно, название и условия поверх фото или цвета. Несколько штук кладут в блок с классом promotion-cards
export const PromotionCard = ({
  promotion,
  tone,
  isMain,
  dictionary,
  locale,
  currency,
  timeZone,
}: PromotionCardProps) => {
  const { name, color, picture } = promotion;
  const discount = discountLabel(promotion, dictionary, currency);

  return (
    <Cover className="promotion-card" picture={picture} alt={name} color={color} tone={tone} isMain={isMain}>
      {discount && <div className="promotion-card-discount">{discount}</div>}
      <div className="promotion-card-name">{formatText(name)}</div>
      {termsLabels(promotion, dictionary, locale, timeZone).map((label) => (
        <Hint key={label}>{label}</Hint>
      ))}
    </Cover>
  );
};
