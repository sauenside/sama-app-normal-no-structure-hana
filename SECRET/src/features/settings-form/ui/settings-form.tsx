"use client";

import { useMemo, type ReactNode } from "react";
import { useStore } from "@tanstack/react-form";
import {
  settingsDictionary,
  useSettings,
  useUpdateSettings,
  type Settings,
} from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import { ICON_SIZE } from "@/shared/config/icon";
import { refreshSiteSettings, useDictionary, useLocale } from "@/shared/i18n";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { FormPageState } from "@/shared/ui/templates/form-page";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_TAB, SETTINGS_TABS, getFieldLabels, type OwnTab } from "../model/form-tabs.config";
import { toFormValues, toSettingsInput, type SettingsFormValues } from "../model/settings-form.schema";
import { useSettingsForm } from "../model/use-settings-form";
import { AnimationTab } from "./tabs/animation-tab";
import { LocalesTab } from "./tabs/locales-tab";
import { OrdersTab } from "./tabs/orders-tab";
import { PanelTab } from "./tabs/panel-tab";
import { ReviewsTab } from "./tabs/reviews-tab";
import { SectionsTab } from "./tabs/sections-tab";
import { TimeTab } from "./tabs/time-tab";

type SettingsFormProps = { ownPanels: Record<OwnTab, ReactNode> };

// Форма открывается с сохранёнными настройками; «Отмена» возвращает их, «Сохранить» отправляет
const SettingsFormContent = ({ settings, ownPanels }: SettingsFormProps & { settings: Settings }) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(settingsDictionary);
  const common = useDictionary(commonDictionary);
  const updateSettings = useUpdateSettings();
  // После сохранения в кэше новые настройки — они и становятся «сохранёнными» для сравнения
  const savedValues = useMemo(() => toFormValues(settings), [settings]);
  const form = useSettingsForm(savedValues);
  const values = useStore(form.store, (state) => state.values);
  const changed = JSON.stringify(values) !== JSON.stringify(savedValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    tabs: SETTINGS_TABS,
    tabLabels: dictionary.tabs,
    initialTab: "locales",
    warnings: {},
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: dictionary.saved,
    save: (formValues: SettingsFormValues) => updateSettings.mutateAsync(toSettingsInput(formValues)),
    // Остаёмся на странице: сохранённое приходит в кэш, и форма сравнивает уже с ним.
    // Пока свой язык панели не выбран, она работает на языке сайта по умолчанию, а его могли сменить; так же меняется и валюта
    onSaved: () => refreshSiteSettings(),
  });

  return (
    <TabbedForm
      controller={controller}
      submitLabel={common.save}
      onCancel={() => confirmLeave(() => form.reset(savedValues))}
      panels={{
        locales: <LocalesTab form={form} />,
        orders: <OrdersTab form={form} />,
        reviews: <ReviewsTab form={form} />,
        sections: <SectionsTab form={form} />,
        animation: <AnimationTab form={form} />,
        time: <TimeTab form={form} />,
        panel: <PanelTab />,
      }}
      ownPanels={ownPanels}
    />
  );
};

// Настройки сайта: вкладки по разделам, внизу «Отмена» и «Сохранить»
export const SettingsForm = ({ ownPanels }: SettingsFormProps) => {
  const { data: settings } = useSettings();

  if (!settings) {
    return (
      <FormPageState>
        <Spinner size={ICON_SIZE.large} />
      </FormPageState>
    );
  }
  return <SettingsFormContent settings={settings} ownPanels={ownPanels} />;
};
