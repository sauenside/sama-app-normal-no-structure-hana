import { createServerFieldErrors, sameFields } from "@/shared/lib/form";
import { type ReviewFormValues } from "../model/review-form.schema";

type FormField = keyof ReviewFormValues;

// Ошибки полей из ответа API: { поле формы отзыва: текст }
export const toServerFieldErrors = createServerFieldErrors<FormField>({
  fields: sameFields(["reply"]),
});
