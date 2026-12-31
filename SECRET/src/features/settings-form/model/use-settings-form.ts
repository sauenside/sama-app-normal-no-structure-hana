import { useForm } from "@tanstack/react-form";
import { useLocale } from "@/shared/i18n";
import { createSettingsFormSchema, type SettingsFormValues } from "./settings-form.schema";

export const useSettingsForm = (defaultValues: SettingsFormValues) => {
  const locale = useLocale();

  return useForm({
    defaultValues,
    validators: { onSubmit: createSettingsFormSchema(locale) },
  });
};

export type SettingsForm = ReturnType<typeof useSettingsForm>;
