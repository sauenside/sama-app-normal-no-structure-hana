import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createPostFormSchema, type PostFormValues } from "./post-form.schema";

// Проверка zod-схемой при отправке; ошибки попадают в поля по их путям
export const usePostForm = (defaultValues: PostFormValues) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createPostFormSchema(locale) },
  });
};

export type PostForm = ReturnType<typeof usePostForm>;
