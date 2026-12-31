"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  ComponentMedia,
  componentDictionary,
  useCreateComponent,
  useUpdateComponent,
  type Component,
} from "@/entities/component";
import type { MediaPickerRender } from "@/entities/media";
import { useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, quote } from "@/shared/lib/formatters";
import { displayName, usageLabel } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toComponentInput, toFormValues, type ComponentFormValues } from "../model/component-form.schema";
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { useComponentForm } from "../model/use-component-form";
import { MainTab } from "./tabs/main-tab";
import { MediaTab } from "./tabs/media-tab";
import { VisibilityTab } from "./tabs/visibility-tab";

type ComponentFormProps = {
  // Есть — изменение, нет — создание
  component: Component | undefined;
  defaultPosition: number;
  renderMediaPicker: MediaPickerRender;
  // После сохранения: получает сохранённый компонент
  onSaved: (component: Component) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма компонента на странице: создание и изменение
export const ComponentForm = ({
  component,
  defaultPosition,
  renderMediaPicker,
  onSaved,
  onCancel,
}: ComponentFormProps) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(componentDictionary);
  const common = useDictionary(commonDictionary);
  const createComponent = useCreateComponent();
  const updateComponent = useUpdateComponent();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(component, defaultPosition), [component, defaultPosition]);
  const form = useComponentForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующего компонента
    tabs: FORM_TABS.filter((item) => item !== "info" || component),
    tabLabels: {},
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: component ? fillText(common.saved, { name: quote(name) }) : fillText(dictionary.created, { name: quote(name) }),
    save: (formValues: ComponentFormValues) => {
      const input = toComponentInput(formValues);
      return component
        ? updateComponent.mutateAsync({ id: component.id, input })
        : createComponent.mutateAsync(input);
    },
    onSaved,
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={values.isAllergen && dictionary.allergen}
      media={
        <ComponentMedia mediaType={values.mediaType} emoji={values.emoji || null} picture={values.picture} size="md" />
      }
      submitLabel={component ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} />,
        appearance: <MediaTab form={form} renderMediaPicker={renderMediaPicker} />,
        visibility: <VisibilityTab form={form} />,
        info: component && (
          <RecordInfo record={component} rows={[{ label: common.pages.modifiers, value: usageLabel(component.modifiers, panelLocale) }]} />
        ),
      }}
    />
  );
};
