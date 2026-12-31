import { postDictionary, type PostListItem } from "@/entities/post";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, formatDateTime, formatText } from "@/shared/lib/formatters";
import { TextCell } from "@/shared/ui/primitives/text-cell";

// Где видна публикация; у новости ещё и когда вышла или выйдет
export const PlaceCell = ({ post: { isListed, publishedAt } }: { post: PostListItem }) => {
  const locale = useLocale();
  const dictionary = useDictionary(postDictionary);
  const date = formatDateTime(publishedAt, locale);
  const dateLabel = new Date(publishedAt) > new Date() ? fillText(dictionary.scheduled, { date }) : date;

  return (
    <TextCell hint={isListed ? dateLabel : undefined}>
      {formatText(dictionary.places[isListed ? "listed" : "unlisted"], TEXT_CASE.label)}
    </TextCell>
  );
};
