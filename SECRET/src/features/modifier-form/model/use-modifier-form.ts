import { useForm } from "@tanstack/react-form";
import type { Locale } from "@/shared/config/locale";
import { useLocale } from "@/shared/i18n";
import { createModifierFormSchema, type ModifierFormValues } from "./modifier-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useModifierForm = (defaultValues: ModifierFormValues, defaultLocale: Locale) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createModifierFormSchema(locale, defaultLocale) },
  });
};

export type ModifierForm = ReturnType<typeof useModifierForm>;
