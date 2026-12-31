import { useState } from "react";
import type { NewReview, ReviewType } from "@/entities/review";
import { ROUTES } from "@/shared/config/routes";
import { useLocale } from "@/shared/providers";

const TOO_MANY_REQUESTS = 429;

// limited — с этого адреса уже отправили слишком много
type Status = "editing" | "sending" | "sent" | "failed" | "limited";

const EMPTY = { rating: null as number | null, authorName: "", contact: "", content: "", isConsentGiven: false };

export const useReviewForm = (initialType: ReviewType) => {
  const { toPath } = useLocale();
  const [values, setValues] = useState({ ...EMPTY, type: initialType });
  const [status, setStatus] = useState<Status>("editing");

  const { type, rating, isConsentGiven } = values;
  const isReview = type === "REVIEW";
  const authorName = values.authorName.trim();
  const content = values.content.trim();

  const missing = {
    rating: isReview && rating === null,
    authorName: authorName === "",
    // Без текста непонятно, что предлагают или на что жалуются
    content: !isReview && content === "",
    consent: !isConsentGiven,
  };

  const send = async () => {
    const review: NewReview = {
      type,
      authorName,
      contact: values.contact.trim() || undefined,
      rating: isReview && rating !== null ? rating : undefined,
      content: content || undefined,
      isConsentGiven,
    };

    setStatus("sending");
    try {
      const { ok, status: code } = await fetch(toPath(ROUTES.reviewSubmit), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(review),
      });
      if (ok) return setStatus("sent");
      setStatus(code === TOO_MANY_REQUESTS ? "limited" : "failed");
    } catch {
      // Нет связи: написанное остаётся в форме
      setStatus("failed");
    }
  };

  return {
    values,
    status,
    missing,
    isMissing: Object.values(missing).some(Boolean),
    change: (patch: Partial<typeof values>) => setValues({ ...values, ...patch }),
    send,
  };
};
