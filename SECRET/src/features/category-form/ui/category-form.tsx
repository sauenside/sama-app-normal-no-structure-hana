"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  CategoryMedia,
  categoryDictionary,
  useCategoryRoots,
  useCreateCategory,
  useUpdateCategory,
  type Category,
} from "@/entities/category";
import type { MediaPickerRender } from "@/entities/media";
import { useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toCategoryInput, toFormValues, type CategoryFormValues } from "../model/category-form.schema";
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { useCategoryForm } from "../model/use-category-form";
import { AttributesTab } from "./tabs/attributes-tab";
import { InfoTab } from "./tabs/info-tab";
import { MainTab } from "./tabs/main-tab";
import { MediaTab } from "./tabs/media-tab";
import { PlacementTab } from "./tabs/placement-tab";
import { VisibilityTab } from "./tabs/visibility-tab";
import "./category-form.css";

type CategoryFormProps = {
  // Есть — изменение, нет — создание
  category: Category | undefined;
  parentId: string | null;
  defaultPosition: number;
  renderMediaPicker: MediaPickerRender;
  // После сохранения: получает сохранённую категорию
  onSaved: (category: Category) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма категории на странице: создание и изменение, все поля, сохранение и предупреждение об уходе
export const CategoryForm = ({
  category,
  parentId,
  defaultPosition,
  renderMediaPicker,
  onSaved,
  onCancel,
}: CategoryFormProps) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(categoryDictionary);
  const common = useDictionary(commonDictionary);
  const { data: roots = [] } = useCategoryRoots();
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(
    () => toFormValues(category, { parentId, position: defaultPosition }),
    [category, parentId, defaultPosition],
  );
  const form = useCategoryForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующей категории
    tabs: FORM_TABS.filter((item) => item !== "info" || category),
    tabLabels: { placement: dictionary.tabs.placement, attributes: common.pages.attributes },
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: fillText(
      category ? common.saved : values.parentId ? dictionary.subcategoryCreated : dictionary.created,
      { name: quote(name) },
    ),
    save: (formValues: CategoryFormValues) => {
      const input = toCategoryInput(formValues);
      return category
        ? updateCategory.mutateAsync({ id: category.id, input })
        : createCategory.mutateAsync(input);
    },
    onSaved,
  });

  const parent = roots.find((root) => root.id === values.parentId);

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={parent ? fillText(dictionary.subcategoryOf, { name: quote(displayName(parent, panelLocale)) }) : dictionary.root}
      media={<CategoryMedia mediaType={values.mediaType} emoji={values.emoji || null} picture={values.picture} size="md" />}
      submitLabel={category ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} />,
        placement: (
          <PlacementTab
            form={form}
            categoryId={category?.id}
            childrenCount={category?.childrenCount ?? 0}
            roots={roots}
          />
        ),
        appearance: <MediaTab form={form} renderMediaPicker={renderMediaPicker} />,
        attributes: <AttributesTab form={form} parent={parent} />,
        visibility: <VisibilityTab form={form} roots={roots} />,
        info: category && <InfoTab category={category} />,
      }}
    />
  );
};
