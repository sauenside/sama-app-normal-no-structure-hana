import { useStore } from "@tanstack/react-form";
import { categoryDictionary, type CategoryRoot } from "@/entities/category";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { VisibilitySettings } from "@/shared/ui/form/visibility-settings";
import { useChangeToast } from "@/shared/ui/overlays/toast";
import type { CategoryForm } from "../../model/use-category-form";

type VisibilityTabProps = {
  form: CategoryForm;
  roots: CategoryRoot[];
};

export const VisibilityTab = ({ form, roots }: VisibilityTabProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(categoryDictionary);
  const parentId = useStore(form.store, (state) => state.values.parentId);
  const parent = roots.find((root) => root.id === parentId);

  // Вкладка смонтирована всегда, поэтому предупреждение приходит сразу, как только выбрали скрытого родителя
  useChangeToast(
    "category-parent-hidden",
    parent && !parent.isEnabled
      ? fillText(dictionary.parentHidden, { name: quote(displayName(parent, locale)) })
      : undefined,
  );

  return <VisibilitySettings form={form} idPrefix="category" />;
};
