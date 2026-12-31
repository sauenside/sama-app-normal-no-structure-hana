"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  modifierDictionary,
  selectionLabel,
  useCreateModifier,
  useUpdateModifier,
  type Modifier,
} from "@/entities/modifier";
import { useDefaultLocale, useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { VisibilitySettings } from "@/shared/ui/form/visibility-settings";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { toFormValues, toModifierInput, type ModifierFormValues } from "../model/modifier-form.schema";
import { useModifierForm } from "../model/use-modifier-form";
import { MainTab } from "./tabs/main-tab";
import { OptionsTab } from "./tabs/options-tab";
import { RulesTab } from "./tabs/rules-tab";

type ModifierFormProps = {
  // Есть — изменение, нет — создание
  modifier: Modifier | undefined;
  defaultPosition: number;
  // После сохранения: получает сохранённый модификатор
  onSaved: (modifier: Modifier) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма модификатора на странице: создание и изменение вместе со всеми вариантами
export const ModifierForm = ({ modifier, defaultPosition, onSaved, onCancel }: ModifierFormProps) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(modifierDictionary);
  const common = useDictionary(commonDictionary);
  const createModifier = useCreateModifier();
  const updateModifier = useUpdateModifier();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();
  const defaultLocale = useDefaultLocale();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(modifier, defaultPosition), [modifier, defaultPosition]);
  const form = useModifierForm(initialValues, defaultLocale);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующего модификатора
    tabs: FORM_TABS.filter((item) => item !== "info" || modifier),
    tabLabels: dictionary.tabs,
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: modifier ? fillText(common.saved, { name: quote(name) }) : fillText(dictionary.created, { name: quote(name) }),
    save: (formValues: ModifierFormValues) => {
      const input = toModifierInput(formValues);
      return modifier
        ? updateModifier.mutateAsync({ id: modifier.id, input })
        : createModifier.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Новые варианты получили id: без них следующее сохранение добавило бы их ещё раз
      form.reset(toFormValues(saved, defaultPosition));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={modifier && selectionLabel(modifier, panelLocale)}
      submitLabel={modifier ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} />,
        options: <OptionsTab form={form} locale={locale} onLocaleChange={setLocale} defaultLocale={defaultLocale} />,
        rules: <RulesTab form={form} />,
        visibility: <VisibilitySettings form={form} idPrefix="modifier" />,
        info: modifier && (
          <RecordInfo record={modifier} rows={[{ label: dictionary.optionsTotal, value: modifier.options.length }]} />
        ),
      }}
    />
  );
};
