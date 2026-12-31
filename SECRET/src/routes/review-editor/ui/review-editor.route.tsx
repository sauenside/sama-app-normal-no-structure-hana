"use client";

import { useRouter } from "next/navigation";
import { reviewDictionary, useReview } from "@/entities/review";
import { ReviewEditor } from "@/features/review-form";
import { ROUTES } from "@/shared/config/routes";
import { useDictionary } from "@/shared/i18n";
import { FormPage } from "@/shared/ui/templates/form-page";
import { useHeaderTitle } from "@/widgets/header";

// Страница отзыва, предложения или жалобы. В шапке — стрелка назад к списку
export const ReviewEditorRoute = ({ reviewId }: { reviewId: string }) => {
  const dictionary = useDictionary(reviewDictionary);
  const router = useRouter();
  const { data: review } = useReview(reviewId);
  useHeaderTitle(dictionary.types[review?.type ?? "REVIEW"], ROUTES.reviews);

  return (
    <FormPage>
      <ReviewEditor reviewId={reviewId} onCancel={() => router.push(ROUTES.reviews)} />
    </FormPage>
  );
};
