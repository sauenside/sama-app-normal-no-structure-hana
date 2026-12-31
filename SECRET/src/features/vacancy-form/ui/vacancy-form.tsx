"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { useEnabledLocales } from "@/entities/settings";
import {
  useCreateVacancy,
  useUpdateVacancy,
  vacancyDictionary,
  type Vacancy,
} from "@/entities/vacancy";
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
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { useVacancyForm } from "../model/use-vacancy-form";
import { toFormValues, toVacancyInput, type VacancyFormValues } from "../model/vacancy-form.schema";
import { ContactsTab } from "./tabs/contacts-tab";
import { MainTab } from "./tabs/main-tab";
import { TermsTab } from "./tabs/terms-tab";

type VacancyFormProps = {
  // Есть — изменение, нет — создание
  vacancy: Vacancy | undefined;
  defaultPosition: number;
  // После сохранения: получает сохранённую вакансию
  onSaved: (vacancy: Vacancy) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма вакансии на странице: создание и изменение
export const VacancyForm = ({ vacancy, defaultPosition, onSaved, onCancel }: VacancyFormProps) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(vacancyDictionary);
  const common = useDictionary(commonDictionary);
  const createVacancy = useCreateVacancy();
  const updateVacancy = useUpdateVacancy();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(vacancy, defaultPosition), [vacancy, defaultPosition]);
  const form = useVacancyForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующей вакансии
    tabs: FORM_TABS.filter((item) => item !== "info" || vacancy),
    tabLabels: {},
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: vacancy ? fillText(common.saved, { name: quote(name) }) : fillText(dictionary.created, { name: quote(name) }),
    save: (formValues: VacancyFormValues) => {
      const input = toVacancyInput(formValues);
      return vacancy ? updateVacancy.mutateAsync({ id: vacancy.id, input }) : createVacancy.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Сервер убирает лишние пробелы: форма показывает сохранённое
      form.reset(toFormValues(saved, defaultPosition));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      submitLabel={vacancy ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} />,
        terms: <TermsTab form={form} />,
        contacts: <ContactsTab form={form} />,
        visibility: (
          <DisplaySettings form={form} idPrefix="vacancy" hint={dictionary.showHint} />
        ),
        info: vacancy && <RecordInfo record={vacancy} />,
      }}
    />
  );
};
