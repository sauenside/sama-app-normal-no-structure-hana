import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createCategoryFormSchema, type CategoryFormValues } from "./category-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям.
// Сохраняет окно (useUpsertModal), а не сама форма
export const useCategoryForm = (defaultValues: CategoryFormValues) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createCategoryFormSchema(locale) },
  });
};

export type CategoryForm = ReturnType<typeof useCategoryForm>;
