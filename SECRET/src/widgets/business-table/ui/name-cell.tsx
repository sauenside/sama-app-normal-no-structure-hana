import { businessDictionary, type Business } from "@/entities/business";
import { MediaThumb } from "@/entities/media";
import { useDictionary, useLocale } from "@/shared/i18n";
import { displayName, pickLocalized } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Логотип и название, под ними отметка «по умолчанию» и адрес
export const NameCell = ({ business }: { business: Business }) => {
  const locale = useLocale();
  const dictionary = useDictionary(businessDictionary);

  return (
    <TextCell
      strong
      media={<MediaThumb media={business.logo} />}
      hint={[business.isDefault && dictionary.defaultMark, pickLocalized(business, "address", locale)].filter(Boolean).join(", ")}
    >
      {displayName(business, locale)}
    </TextCell>
  );
};
