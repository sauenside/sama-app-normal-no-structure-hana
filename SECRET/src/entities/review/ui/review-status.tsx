import { useDictionary } from "@/shared/i18n";
import { Dot, type DotTone } from "@/shared/ui/primitives/dot";
import { StatusText } from "@/shared/ui/primitives/status-text";
import { reviewDictionary } from "../dictionary/review.dictionary";
import type { ReviewStatus as Status } from "../model/schemas";

// Новый заметнее остальных: он ждёт решения
const TONE: Record<Status, DotTone> = {
  NEW: "warning",
  PUBLISHED: "success",
  HIDDEN: "muted",
  RESOLVED: "success",
};

export const ReviewDot = ({ status }: { status: Status }) => <Dot tone={TONE[status]} />;

export const ReviewStatus = ({ status }: { status: Status }) => {
  const dictionary = useDictionary(reviewDictionary);

  return <StatusText tone={TONE[status]}>{dictionary.statuses[status]}</StatusText>;
};
