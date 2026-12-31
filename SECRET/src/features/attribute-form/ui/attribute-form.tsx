"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import {
  attributeDictionary,
  hasValues,
  useCreateAttribute,
  useUpdateAttribute,
  valuesCountLabel,
  type Attribute,
} from "@/entities/attribute";
import { useDefaultLocale, useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, quote } from "@/shared/lib/formatters";
import { displayName, usageLabel } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { toAttributeInput, toFormValues, type AttributeFormValues } from "../model/attribute-form.schema";
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { useAttributeForm } from "../model/use-attribute-form";
import { MainTab } from "./tabs/main-tab";
import { ValuesTab } from "./tabs/values-tab";
import { VisibilityTab } from "./tabs/visibility-tab";

type AttributeFormProps = {
  // Есть — изменение, нет — создание
  attribute: Attribute | undefined;
  defaultPosition: number;
  // После сохранения: получает сохранённый атрибут
  onSaved: (attribute: Attribute) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма атрибута на странице: создание и изменение вместе со всеми значениями
export const AttributeForm = ({ attribute, defaultPosition, onSaved, onCancel }: AttributeFormProps) => {
  const panelLocale = useLocale();
  const dictionary = useDictionary(attributeDictionary);
  const common = useDictionary(commonDictionary);
  const createAttribute = useCreateAttribute();
  const updateAttribute = useUpdateAttribute();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();
  const defaultLocale = useDefaultLocale();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(attribute, defaultPosition), [attribute, defaultPosition]);
  const form = useAttributeForm(initialValues, defaultLocale);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Значения» есть только у списка и цвета, «Информация» — только у существующего атрибута
    tabs: FORM_TABS.filter(
      (item) => (item !== "values" || hasValues(values.type)) && (item !== "info" || attribute),
    ),
    tabLabels: { values: dictionary.values },
    initialTab: "main",
    warnings: getTabWarnings(values, defaultLocale),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: attribute ? fillText(common.saved, { name: quote(name) }) : fillText(dictionary.created, { name: quote(name) }),
    save: (formValues: AttributeFormValues) => {
      const input = toAttributeInput(formValues, defaultLocale);
      return attribute
        ? updateAttribute.mutateAsync({ id: attribute.id, input })
        : createAttribute.mutateAsync({ ...input, type: formValues.type });
    },
    onSaved: (saved) => {
      // Новые значения получили id: без них следующее сохранение добавило бы их ещё раз
      form.reset(toFormValues(saved, defaultPosition));
      onSaved(saved);
    },
  });

  const subtitle =
    attribute &&
    [dictionary.types[attribute.type], hasValues(attribute.type) && valuesCountLabel(attribute.values.length, panelLocale)]
      .filter(Boolean)
      .join(", ");

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={subtitle}
      submitLabel={attribute ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: (
          <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} isTypeLocked={!!attribute} />
        ),
        values: <ValuesTab form={form} locale={locale} onLocaleChange={setLocale} defaultLocale={defaultLocale} />,
        visibility: <VisibilityTab form={form} />,
        info: attribute && (
          <RecordInfo
            record={attribute}
            rows={[{ label: common.pages.categories, value: usageLabel(attribute.categories, panelLocale) }]}
          />
        ),
      }}
    />
  );
};
