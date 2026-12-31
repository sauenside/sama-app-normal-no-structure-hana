"use client";

import { useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { MediaThumb, type MediaPickerRender } from "@/entities/media";
import {
  discountLabel,
  periodLabel,
  promotionDictionary,
  useCreatePromotion,
  useUpdatePromotion,
  type Promotion,
} from "@/entities/promotion";
import { useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useCurrency, useDictionary, useLocale } from "@/shared/i18n";
import { fillText, formatText, quote } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { VisibilitySettings } from "@/shared/ui/form/visibility-settings";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { FIELD_TAB, FORM_TABS, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import { toFormValues, toPromotionInput, type PromotionFormValues } from "../model/promotion-form.schema";
import { usePromotionForm } from "../model/use-promotion-form";
import { MainTab } from "./tabs/main-tab";
import { PictureTab } from "./tabs/picture-tab";
import { ProductsTab } from "./tabs/products-tab";
import { TermsTab } from "./tabs/terms-tab";

type PromotionFormProps = {
  // Есть — изменение, нет — создание
  promotion: Promotion | undefined;
  defaultPosition: number;
  renderMediaPicker: MediaPickerRender;
  // После сохранения: получает сохранённую акцию
  onSaved: (promotion: Promotion) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма акции на странице: создание и изменение
export const PromotionForm = ({
  promotion,
  defaultPosition,
  renderMediaPicker,
  onSaved,
  onCancel,
}: PromotionFormProps) => {
  const panelLocale = useLocale();
  const currency = useCurrency();
  const dictionary = useDictionary(promotionDictionary);
  const common = useDictionary(commonDictionary);
  const createPromotion = useCreatePromotion();
  const updatePromotion = useUpdatePromotion();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();

  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(() => toFormValues(promotion, defaultPosition), [promotion, defaultPosition]);
  const form = usePromotionForm(initialValues);
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующей акции
    tabs: FORM_TABS.filter((item) => item !== "info" || promotion),
    tabLabels: { products: common.pages.products, picture: common.fields.picture },
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: promotion ? fillText(common.saved, { name: quote(name) }) : fillText(dictionary.created, { name: quote(name) }),
    save: (formValues: PromotionFormValues) => {
      const input = toPromotionInput(formValues);
      return promotion
        ? updatePromotion.mutateAsync({ id: promotion.id, input })
        : createPromotion.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Сервер мог убрать лишнее, например размер у акции без скидки: форма показывает сохранённое
      form.reset(toFormValues(saved, defaultPosition));
      onSaved(saved);
    },
  });

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={promotion && `${dictionary.phases[promotion.phase]}, ${discountLabel(promotion, panelLocale, currency)}`}
      media={<MediaThumb media={values.picture} size="md" />}
      submitLabel={promotion ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: <MainTab form={form} locale={locale} onLocaleChange={setLocale} enabledLocales={enabledLocales} />,
        terms: <TermsTab form={form} />,
        products: <ProductsTab form={form} />,
        picture: <PictureTab form={form} renderMediaPicker={renderMediaPicker} />,
        visibility: <VisibilitySettings form={form} idPrefix="promotion" />,
        info: promotion && (
          <RecordInfo
            record={promotion}
            rows={[
              { label: dictionary.discount, value: formatText(discountLabel(promotion, panelLocale, currency), TEXT_CASE.label) },
              { label: dictionary.period, value: formatText(periodLabel(promotion, panelLocale), TEXT_CASE.label) },
              { label: dictionary.productsTotal, value: promotion.products.length },
            ]}
          />
        ),
      }}
    />
  );
};
