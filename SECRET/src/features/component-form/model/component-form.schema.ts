import { z } from "zod";
import type { Component, ComponentInput } from "@/entities/component";
import {
  appearanceFormShape,
  getAppearanceIssue,
  mediaDictionary,
  toAppearanceFormValues,
  toAppearanceInput,
} from "@/entities/media";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { isLocalizedEmpty, localizedFields, localizedKey, localizedShape } from "@/shared/lib/localized";
import { createFieldRules } from "@/shared/lib/schemas";

const createFormShape = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);

  return z.object({
    ...localizedShape("name", fields.name),
    note: fields.note,
    ...appearanceFormShape,
    isAllergen: z.boolean(),
    isEnabled: z.boolean(),
    position: fields.position,
  });
};

export type ComponentFormValues = z.infer<ReturnType<typeof createFormShape>>;

// panelLocale — язык текстов об ошибках. Название обязательно хотя бы на одном языке
export const createComponentFormSchema = (panelLocale: Locale) => {
  const { rules } = commonDictionary[panelLocale];

  return createFormShape(panelLocale).superRefine((values, context) => {
    if (isLocalizedEmpty(values, "name")) {
      context.addIssue({ code: "custom", path: [localizedKey("name", panelLocale)], message: rules.nameRequired });
    }
    const appearanceIssue = getAppearanceIssue(values);
    if (appearanceIssue) {
      context.addIssue({ code: "custom", path: [appearanceIssue], message: mediaDictionary[panelLocale].rules[appearanceIssue] });
    }
  });
};

export const toFormValues = (component: Component | undefined, defaultPosition: number): ComponentFormValues => ({
  ...localizedFields("name", (key) => component?.[key] ?? ""),
  note: component?.note ?? "",
  ...toAppearanceFormValues(component ?? { mediaType: "NONE", emoji: null, picture: null }),
  isAllergen: component?.isAllergen ?? false,
  isEnabled: component?.isEnabled ?? true,
  position: component?.position ?? defaultPosition,
});

// Пустую заметку сервер хранит как null
export const toComponentInput = ({ mediaType, emoji, picture, ...values }: ComponentFormValues): ComponentInput => ({
  ...values,
  ...toAppearanceInput({ mediaType, emoji, picture }),
  ...localizedFields("name", (key) => values[key].trim()),
  note: values.note.trim(),
});
