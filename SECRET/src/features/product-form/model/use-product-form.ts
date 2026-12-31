import { useForm } from "@tanstack/react-form";
import type { Locale } from "@/shared/config/locale";
import { useLocale } from "@/shared/i18n";
import { createProductFormSchema, type GetAvailable, type ProductFormValues } from "./product-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useProductForm = (
  defaultValues: ProductFormValues,
  defaultLocale: Locale,
  getAvailable: GetAvailable,
) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createProductFormSchema(locale, defaultLocale, getAvailable) },
  });
};

export type ProductForm = ReturnType<typeof useProductForm>;
