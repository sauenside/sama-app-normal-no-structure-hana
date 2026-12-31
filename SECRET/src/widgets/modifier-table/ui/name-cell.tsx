import type { ModifierListItem } from "@/entities/modifier";
import { useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Заметка для себя отличает одинаковые названия
export const NameCell = ({ modifier }: { modifier: ModifierListItem }) => {
  const locale = useLocale();

  return (
    <TextCell strong hint={modifier.note}>
      {displayName(modifier, locale)}
    </TextCell>
  );
};
