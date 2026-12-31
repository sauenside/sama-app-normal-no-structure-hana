import { Star } from "lucide-react";
import clsx from "clsx";
import { ICON_SIZE } from "@/shared/config/icon";
import { RATINGS } from "@/shared/config/rating";
import "./stars.css";

// Готовая оценка, менять её нельзя
export const Stars = ({ rating }: { rating: number }) => (
  <div className="stars">
    {RATINGS.map((value) => (
      <Star key={value} size={ICON_SIZE.medium} className={clsx("star", value <= rating && "is-active")} />
    ))}
  </div>
);
