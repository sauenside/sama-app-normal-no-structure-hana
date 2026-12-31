import { reviewDictionary, type Review } from "@/entities/review";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText, truncate } from "@/shared/lib/formatters";
import { Rating } from "@/shared/ui/primitives/rating";
import { TextCell } from "@/shared/ui/primitives/text-cell";

const CONTENT_LENGTH = 60;

// Кто написал, начало текста и оценка
export const ReviewCell = ({ review: { type, authorName, content, rating } }: { review: Review }) => {
  const dictionary = useDictionary(reviewDictionary);
  const preview = content && truncate(content, CONTENT_LENGTH);
  // У отзыва под текстом звёзды, у предложения и жалобы их нет, поэтому тип стоит перед текстом
  const hint =
    preview && type !== "REVIEW" ? `${formatText(dictionary.types[type], TEXT_CASE.label)}: ${preview}` : preview;

  return (
    <TextCell strong hint={hint} extra={rating && <Rating value={rating} />}>
      {formatText(authorName, TEXT_CASE.name)}
    </TextCell>
  );
};
