import { z } from "zod";
import type { Label, LabelInput } from "@/entities/label";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { DEFAULT_COLOR } from "@/shared/lib/color";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedShape } from "@/shared/lib/localized";
import { createFieldRules } from "@/shared/lib/schemas";

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);

  return z.object({
    ...localizedShape("name", fields.name),
    emoji: z.string(),
    color: z.string(),
    isEnabled: z.boolean(),
    position: fields.position,
  });
};

export type LabelFormValues = z.infer<ReturnType<typeof createFormShape>>;

// panelLocale — язык текстов об ошибках. Название обязательно хотя бы на одном языке
export const createLabelFormSchema = (panelLocale: Locale) => {
  const { rules } = commonDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    if (isLocalizedEmpty(values, "name")) {
      context.addIssue({ code: "custom", path: [localizedKey("name", panelLocale)], message: rules.nameRequired });
    }
  });
};

export const toFormValues = (label: Label | undefined, defaultPosition: number): LabelFormValues => ({
  ...localizedFields("name", (key) => label?.[key] ?? ""),
  emoji: label?.emoji ?? "",
  color: label?.color ?? DEFAULT_COLOR,
  isEnabled: label?.isEnabled ?? true,
  position: label?.position ?? defaultPosition,
});

// Метку без эмодзи сервер хранит с null
export const toLabelInput = (values: LabelFormValues): LabelInput => ({
  ...values,
  ...localizedFields("name", (key) => values[key].trim()),
  emoji: values.emoji.trim() || null,
});
