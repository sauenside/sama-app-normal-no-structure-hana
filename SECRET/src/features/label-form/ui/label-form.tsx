"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { labelDictionary, useCreateLabel, useUpdateLabel, type Label } from "@/entities/label";
import { useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { DisplaySettings } from "@/shared/ui/form/visibility-settings";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toLabelInput, toFormValues, type LabelFormValues } from "../model/label-form.schema";
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { useLabelForm } from "../model/use-label-form";
import { AppearanceTab } from "./tabs/appearance-tab";
import { MainTab } from "./tabs/main-tab";

type LabelFormProps = {
  // Есть — изменение, нет — создание
  label: Label | undefined;
  defaultPosition: number;
  // После сохранения: получает сохранённую метку
  onSaved: (label: Label) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма метки на странице: создание и изменение
export const LabelForm = ({ label, defaultPosition, onSaved, onCancel }: LabelFormProps) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(labelDictionary);
  const common = useDictionary(commonDictionary);
  const createLabel = useCreateLabel();
  const updateLabel = useUpdateLabel();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(label, defaultPosition), [label, defaultPosition]);
  const form = useLabelForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующей метки
    tabs: FORM_TABS.filter((item) => item !== "info" || label),
    tabLabels: {},
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: label ? fillText(common.saved, { name: quote(name) }) : fillText(dictionary.created, { name: quote(name) }),
    save: (formValues: LabelFormValues) => {
      const input = toLabelInput(formValues);
      return label
        ? updateLabel.mutateAsync({ id: label.id, input })
        : createLabel.mutateAsync(input);
    },
    onSaved,
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      submitLabel={label ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} />,
        appearance: <AppearanceTab form={form} />,
        visibility: <DisplaySettings form={form} idPrefix="label" hint={dictionary.showHint} />,
        info: label && <RecordInfo record={label} />,
      }}
    />
  );
};
