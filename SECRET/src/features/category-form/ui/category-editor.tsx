"use client";

import { categoryDictionary, useCategory, useCategoryMetrics, type Category } from "@/entities/category";
import type { MediaPickerRender } from "@/entities/media";
import { ICON_SIZE } from "@/shared/config/icon";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { CategoryForm } from "./category-form";

type CategoryEditorProps = {
  // Есть — изменение этой категории, нет — создание
  categoryId?: string;
  // Куда добавить новую: id родителя или null для корневой
  parentId: string | null;
  renderMediaPicker: MediaPickerRender;
  onSaved: (category: Category) => void;
  onCancel: () => void;
};

// Форма открывается, когда загружено всё нужное: категория при изменении,
// а при создании — место среди соседей, чтобы новая встала последней
export const CategoryEditor = ({ categoryId, parentId, renderMediaPicker, onSaved, onCancel }: CategoryEditorProps) => {
  const dictionary = useDictionary(categoryDictionary);
  const editing = useCategory(categoryId ?? null);
  const { data: parent } = useCategory(categoryId ? null : parentId);
  const { data: metrics } = useCategoryMetrics();

  if (categoryId && editing.isError) {
    return <FormPageState>{formatText(dictionary.errors.CATEGORY_NOT_FOUND, TEXT_CASE.hint)}</FormPageState>;
  }

  const ready = categoryId ? !!editing.data : parentId ? !!parent : !!metrics;
  if (!ready) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }

  const siblings = (parentId ? parent?.childrenCount : metrics?.roots) ?? 0;

  return (
    <CategoryForm
      // Новая запись или другая категория — новая форма без старых значений
      key={categoryId ?? `new-${parentId ?? "root"}`}
      category={editing.data}
      parentId={categoryId ? (editing.data?.parentId ?? null) : parentId}
      defaultPosition={siblings + 1}
      renderMediaPicker={renderMediaPicker}
      onSaved={onSaved}
      onCancel={onCancel}
    />
  );
};
