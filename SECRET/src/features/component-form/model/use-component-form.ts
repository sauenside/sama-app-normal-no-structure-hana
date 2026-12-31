import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createComponentFormSchema, type ComponentFormValues } from "./component-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useComponentForm = (defaultValues: ComponentFormValues) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createComponentFormSchema(locale) },
  });
};

export type ComponentForm = ReturnType<typeof useComponentForm>;
