import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createReviewFormSchema, type ReviewFormValues } from "./review-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useReviewForm = (defaultValues: ReviewFormValues) => {
  const locale = useLocale();

  return useForm({ defaultValues, validators: { onSubmit: createReviewFormSchema(locale) } });
};

export type ReviewForm = ReturnType<typeof useReviewForm>;
