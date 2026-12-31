import type { Media } from "@/shared/api/schemas";
import { formatMoney, formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { Checkbox } from "@/shared/ui/controls/checkbox";
import { Thumb } from "@/shared/ui/primitives/thumb";
import "./option-row.css";

type OptionRowProps = {
  name: string;
  // Без фото и эмодзи квадрата слева нет
  media: Media | null;
  // Доплата, 0 — бесплатно
  price?: number;
  isActive: boolean;
  isDisabled?: boolean;
  onChange: () => void;
};

// Один вариант строкой: картинка, название, доплата и отметка. Для списков, где вариантов много
export const OptionRow = ({ name, media, price = 0, isActive, isDisabled, onChange }: OptionRowProps) => {
  const { currency } = useLocale();

  return (
    <label className="option-row">
      {media && media.mediaType !== "NONE" && <Thumb media={media} size="sm" alt={name} />}
      <div className="option-row-name">{formatText(name)}</div>
      <div className="option-row-price">{price > 0 && `+${formatMoney(price, currency)}`}</div>
      <Checkbox checked={isActive} disabled={isDisabled} onChange={onChange} />
    </label>
  );
};
