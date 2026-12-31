"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  businessDictionary,
  useCreateBusiness,
  useUpdateBusiness,
  type Business,
} from "@/entities/business";
import { MediaThumb, type MediaPickerRender } from "@/entities/media";
import { useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, quote } from "@/shared/lib/formatters";
import { displayName, pickLocalized } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toBusinessInput, toFormValues, type BusinessFormValues } from "../model/business-form.schema";
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { useBusinessForm } from "../model/use-business-form";
import { AppearanceTab } from "./tabs/appearance-tab";
import { ContactsTab } from "./tabs/contacts-tab";
import { LinksTab } from "./tabs/links-tab";
import { MainTab } from "./tabs/main-tab";
import { ScheduleTab } from "./tabs/schedule-tab";
import { ServiceTab } from "./tabs/service-tab";
import { VisibilityTab } from "./tabs/visibility-tab";

type BusinessFormProps = {
  // Есть — изменение, нет — создание
  business: Business | undefined;
  // Сколько филиалов уже есть
  savedCount: number;
  renderLogoPicker: MediaPickerRender;
  renderCoverPicker: MediaPickerRender;
  // После сохранения: получает сохранённый филиал
  onSaved: (business: Business) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма филиала на странице: создание и изменение
export const BusinessForm = ({
  business,
  savedCount,
  renderLogoPicker,
  renderCoverPicker,
  onSaved,
  onCancel,
}: BusinessFormProps) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(businessDictionary);
  const common = useDictionary(commonDictionary);
  const createBusiness = useCreateBusiness();
  const updateBusiness = useUpdateBusiness();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();

  const defaults = useMemo(() => ({ position: savedCount + 1, isDefault: savedCount === 0 }), [savedCount]);
  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(business, defaults), [business, defaults]);
  const form = useBusinessForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующего филиала
    tabs: FORM_TABS.filter((item) => item !== "info" || business),
    tabLabels: dictionary.tabs,
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: business ? fillText(common.saved, { name: quote(name) }) : fillText(dictionary.created, { name: quote(name) }),
    save: (formValues: BusinessFormValues) => {
      const input = toBusinessInput(formValues);
      return business
        ? updateBusiness.mutateAsync({ id: business.id, input })
        : createBusiness.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Ссылки могли дополниться, а пустые номера пропасть: форма показывает сохранённое
      form.reset(toFormValues(saved, defaults));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={pickLocalized(values, "address", panelLocale)}
      media={<MediaThumb media={values.logo} size="md" />}
      submitLabel={business ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} />,
        appearance: (
          <AppearanceTab form={form} renderLogoPicker={renderLogoPicker} renderCoverPicker={renderCoverPicker} />
        ),
        contacts: <ContactsTab form={form} locale={locale} onLocaleChange={setLocale} />,
        links: <LinksTab form={form} />,
        schedule: <ScheduleTab form={form} />,
        service: <ServiceTab form={form} />,
        visibility: <VisibilityTab form={form} isDefaultLocked={initialValues.isDefault} />,
        info: business && <RecordInfo record={business} />,
      }}
    />
  );
};
