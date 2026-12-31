import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createBusinessFormSchema, type BusinessFormValues } from "./business-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useBusinessForm = (defaultValues: BusinessFormValues) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createBusinessFormSchema(locale) },
  });
};

export type BusinessForm = ReturnType<typeof useBusinessForm>;
