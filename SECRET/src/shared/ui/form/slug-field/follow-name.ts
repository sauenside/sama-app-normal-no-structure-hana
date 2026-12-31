import type { Locale } from "@/shared/config/locale";
import type { AnyForm } from "@/shared/lib/form";
import { pickLocalized } from "@/shared/lib/localized";
import { slugify } from "@/shared/lib/slug";

// Адрес следует за названием на языке по умолчанию, а пока его нет — за названием на другом языке.
// Поменяли адрес вручную (поле формы slugAuto) — больше не следует
export const followName = (form: AnyForm, base: "name" | "title", defaultLocale: Locale) => () => {
  if (!form.getFieldValue("slugAuto")) return;
  form.setFieldValue("slug", slugify(pickLocalized(form.state.values, base, defaultLocale) ?? ""));
};
