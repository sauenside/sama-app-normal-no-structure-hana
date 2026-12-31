import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createVacancyFormSchema, type VacancyFormValues } from "./vacancy-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useVacancyForm = (defaultValues: VacancyFormValues) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createVacancyFormSchema(locale) },
  });
};

export type VacancyForm = ReturnType<typeof useVacancyForm>;
