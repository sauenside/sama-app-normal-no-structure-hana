import type { Dictionary } from "@/shared/config/dictionary";
import { formatText } from "@/shared/lib/formatters";
import { Hint } from "@/shared/ui/primitives/hint";
import { Panel } from "@/shared/ui/primitives/panel";
import { Prose } from "@/shared/ui/primitives/prose";
import { Stars } from "@/shared/ui/primitives/stars";
import type { Review } from "../model/review.schema";
import "./review-card.css";

type ReviewCardProps = {
  review: Review;
  // Уже на языке страницы
  date: string;
  dictionary: Dictionary;
};

export const ReviewCard = ({ review, date, dictionary }: ReviewCardProps) => (
  <Panel title={review.authorName}>
    <div className="review-card-head">
      <Stars rating={review.rating} />
      <Hint>{date}</Hint>
    </div>
    {review.content && <Prose>{review.content}</Prose>}
    {review.reply && (
      <div className="review-card-reply">
        <div className="review-card-reply-title">{formatText(dictionary.reviewReply)}</div>
        <Prose>{review.reply}</Prose>
      </div>
    )}
  </Panel>
);
