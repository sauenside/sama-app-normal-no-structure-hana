import { ComponentMedia, type Component } from "@/entities/component";
import { useLocale } from "@/shared/i18n";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Заметка для себя отличает одинаковые названия
export const NameCell = ({ component }: { component: Component }) => {
  const locale = useLocale();

  return (
    <TextCell
      strong
      hint={component.note}
      media={<ComponentMedia mediaType={component.mediaType} emoji={component.emoji} picture={component.picture} />}
    >
      {displayName(component, locale)}
    </TextCell>
  );
};
