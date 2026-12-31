"use client";

import { reviewDictionary, useReview } from "@/entities/review";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { ReviewForm } from "./review-form";

type ReviewEditorProps = {
  reviewId: string;
  onCancel: () => void;
};

export const ReviewEditor = ({ reviewId, onCancel }: ReviewEditorProps) => {
  const dictionary = useDictionary(reviewDictionary);
  const { data: review, isError } = useReview(reviewId);

  if (isError) return <FormPageState>{formatText(dictionary.errors.REVIEW_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;

  if (!review) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  // Другой отзыв — новая форма без старых значений
  return <ReviewForm key={reviewId} review={review} onCancel={onCancel} />;
};
