import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createLabelFormSchema, type LabelFormValues } from "./label-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const useLabelForm = (defaultValues: LabelFormValues) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createLabelFormSchema(locale) },
  });
};

export type LabelForm = ReturnType<typeof useLabelForm>;
