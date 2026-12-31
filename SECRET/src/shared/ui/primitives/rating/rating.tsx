import { Star } from "lucide-react";
import { ICON_SIZE } from "@/shared/config/icon";
import "./rating.css";

const STARS = [1, 2, 3, 4, 5];

// Оценка звёздами: закрашено столько, сколько поставили
export const Rating = ({ value }: { value: number }) => (
  <div className="rating">
    {STARS.map((star) => (
      <Star key={star} size={ICON_SIZE.small} fill={star <= value ? "currentColor" : "none"} />
    ))}
  </div>
);
