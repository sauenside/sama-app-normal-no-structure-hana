import { z } from "zod";
import type { Category, CategoryInput } from "@/entities/category";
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

// panelLocale — язык текстов об ошибках. Название обязательно хотя бы на одном языке
export const createCategoryFormSchema = (panelLocale: Locale) => {
  const fields = createFieldRules(panelLocale);
  const { rules } = commonDictionary[panelLocale];

  return z
    .object({
      ...localizedShape("name", fields.name),
      ...localizedShape("description", fields.description),
      parentId: z.string().nullable(),
      position: fields.position,
      ...appearanceFormShape,
      isActive: z.boolean(),
      isEnabled: z.boolean(),
      attributeIds: z.array(z.string()),
    })
    .superRefine((values, context) => {
      if (isLocalizedEmpty(values, "name")) {
        context.addIssue({ code: "custom", path: [localizedKey("name", panelLocale)], message: rules.nameRequired });
      }
      const appearanceIssue = getAppearanceIssue(values);
      if (appearanceIssue) {
        context.addIssue({ code: "custom", path: [appearanceIssue], message: mediaDictionary[panelLocale].rules[appearanceIssue] });
      }
    });
};

export type CategoryFormValues = z.infer<ReturnType<typeof createCategoryFormSchema>>;

type FormDefaults = { parentId: string | null; position: number };

export const toFormValues = (category: Category | undefined, defaults: FormDefaults): CategoryFormValues =>
  category
    ? {
        ...localizedFields("name", (key) => category[key]),
        ...localizedFields("description", (key) => category[key] ?? ""),
        parentId: category.parentId,
        position: category.position,
        ...toAppearanceFormValues(category),
        isActive: category.isActive,
        isEnabled: category.isEnabled,
        attributeIds: category.attributeIds,
      }
    : {
        ...localizedFields("name", () => ""),
        ...localizedFields("description", () => ""),
        parentId: defaults.parentId,
        position: defaults.position,
        mediaType: "EMOJI",
        emoji: "🏷️",
        picture: null,
        isActive: true,
        isEnabled: true,
        attributeIds: [],
      };

// Пустое описание сервер хранит как null
export const toCategoryInput = ({ mediaType, emoji, picture, ...values }: CategoryFormValues): CategoryInput => ({
  ...values,
  ...toAppearanceInput({ mediaType, emoji, picture }),
  ...localizedFields("name", (key) => values[key].trim()),
  ...localizedFields("description", (key) => values[key].trim()),
});
