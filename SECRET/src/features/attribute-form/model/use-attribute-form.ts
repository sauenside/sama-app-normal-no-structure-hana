import { useForm } from "@tanstack/react-form";
import type { Locale } from "@/shared/config/locale";
import { useLocale } from "@/shared/i18n";
import { createAttributeFormSchema, type AttributeFormValues } from "./attribute-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useAttributeForm = (defaultValues: AttributeFormValues, defaultLocale: Locale) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createAttributeFormSchema(locale, defaultLocale) },
  });
};

export type AttributeForm = ReturnType<typeof useAttributeForm>;
