import type { AttributeListItem } from "@/entities/attribute";
import { useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Заметка для себя отличает одинаковые названия
export const NameCell = ({ attribute }: { attribute: AttributeListItem }) => {
  const locale = useLocale();

  return (
    <TextCell strong hint={attribute.note}>
      {displayName(attribute, locale)}
    </TextCell>
  );
};
