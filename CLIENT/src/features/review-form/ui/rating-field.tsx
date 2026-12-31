import { Star } from "lucide-react";
import clsx from "clsx";
import { RATINGS } from "@/shared/config/rating";
import { formatText } from "@/shared/lib/formatters";
import { Hint } from "@/shared/ui/primitives/hint";
import "./rating-field.css";

type RatingFieldProps = {
  title: string;
  hint?: string;
  value: number | null;
  isMissing: boolean;
  onChange: (value: number) => void;
};

const STAR_SIZE = 30;

export const RatingField = ({ title, hint, value, isMissing, onChange }: RatingFieldProps) => (
  <div className={clsx("rating-field", isMissing && "is-missing")}>
    <div className="rating-field-title">{formatText(title)}</div>
    {hint && <Hint>{hint}</Hint>}
    <div className="rating-field-stars">
      {RATINGS.map((rating) => (
        <button key={rating} type="button" onClick={() => onChange(rating)}>
          <Star size={STAR_SIZE} className={clsx("star", value !== null && rating <= value && "is-active")} />
        </button>
      ))}
    </div>
  </div>
);
