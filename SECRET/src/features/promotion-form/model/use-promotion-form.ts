import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createPromotionFormSchema, type PromotionFormValues } from "./promotion-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const usePromotionForm = (defaultValues: PromotionFormValues) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createPromotionFormSchema(locale) },
  });
};

export type PromotionForm = ReturnType<typeof usePromotionForm>;
