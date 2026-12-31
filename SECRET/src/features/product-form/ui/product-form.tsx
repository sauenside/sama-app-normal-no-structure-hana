"use client";

import { useCallback, useMemo, useState } from "react";
import { useStore } from "@tanstack/react-form";
import { categoryPathLabel, isCategoryVisible } from "@/entities/category";
import type { MediaGalleryRender } from "@/entities/media";
import {
  ProductThumb,
  priceLabel,
  productDictionary,
  useCreateProduct,
  useUpdateProduct,
  type Product,
  type ProductType,
} from "@/entities/product";
import { useDefaultLocale, useEnabledLocales } from "@/entities/settings";
import { commonDictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useCurrency, useDictionary, useLocale } from "@/shared/i18n";
import { fillText, formatText, quote } from "@/shared/lib/formatters";
import { displayName, usageLabel } from "@/shared/lib/localized";
import { isHiddenByParent } from "@/shared/lib/visibility";
import { useLeaveGuard } from "@/shared/ui/form/leave-guard";
import { RecordInfo } from "@/shared/ui/form/record-info";
import { TabbedForm, useTabbedForm } from "@/shared/ui/form/tabbed-form";
import { VisibilitySettings } from "@/shared/ui/form/visibility-settings";
import { useChangeToast } from "@/shared/ui/overlays/toast";
import { toServerFieldErrors } from "../lib/to-server-field-errors";
import { getAvailableAttributes } from "../model/available-attributes";
import { FIELD_TAB, FORM_TABS, TAB_TYPE, getFieldLabels, getTabWarnings } from "../model/form-tabs.config";
import {
  isAttributeFilled,
  toFormValues,
  toPrice,
  toProductInput,
  type ProductFormValues,
} from "../model/product-form.schema";
import type { FormOptions } from "../model/use-form-options";
import { useProductAttributes } from "../model/use-product-attributes";
import { useProductForm } from "../model/use-product-form";
import { useProductType } from "../model/use-product-type";
import { AppearanceTab } from "./tabs/appearance-tab";
import { AttributesTab } from "./tabs/attributes-tab";
import { BundleTab } from "./tabs/bundle-tab";
import { ComponentsTab } from "./tabs/components-tab";
import { HoursFields } from "./tabs/hours-fields";
import { LabelsTab } from "./tabs/labels-tab";
import { MainTab } from "./tabs/main-tab";
import { ModifiersTab } from "./tabs/modifiers-tab";
import { PriceTab } from "./tabs/price-tab";
import { RecommendationsTab } from "./tabs/recommendations-tab";

type ProductFormProps = {
  // Есть — изменение, нет — создание
  product: Product | undefined;
  defaultPosition: number;
  // Пустая — категорию выберут в форме
  defaultCategoryId: string;
  // Записи, из которых собирают продукт
  options: FormOptions;
  renderMediaGallery: MediaGalleryRender;
  // После сохранения: получает сохранённый продукт
  onSaved: (product: Product) => void;
  // «Отмена»: несохранённые изменения сначала подтверждаются
  onCancel: () => void;
};

// Форма продукта на странице: создание и изменение
export const ProductForm = ({
  product,
  defaultPosition,
  defaultCategoryId,
  options,
  renderMediaGallery,
  onSaved,
  onCancel,
}: ProductFormProps) => {
  const panelLocale = useLocale();
  const currency = useCurrency();
  const dictionary = useDictionary(productDictionary);
  const common = useDictionary(commonDictionary);
  const { categories, attributes } = options;
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const [locale, setLocale] = useState<Locale>(panelLocale);
  const enabledLocales = useEnabledLocales();
  const defaultLocale = useDefaultLocale();

  const defaults = useMemo(
    () => ({ position: defaultPosition, categoryId: defaultCategoryId }),
    [defaultPosition, defaultCategoryId],
  );
  // Значения, с которыми форма открылась; после сохранения изменений — новые значения записи
  const initialValues = useMemo(
    () => toFormValues(product, defaults, attributes),
    [product, defaults, attributes],
  );
  const getAvailable = useCallback(
    (categoryId: string) => getAvailableAttributes({ attributes, categories }, categoryId, product),
    [attributes, categories, product],
  );
  const form = useProductForm(initialValues, defaultLocale, getAvailable);
  const { changeAttribute, changeCategory } = useProductAttributes({
    form,
    getAvailable,
    savedVariants: initialValues.variants,
  });
  const switchType = useProductType(form, initialValues);
  const changeType = (type: ProductType) => {
    switchType(type);
    // Пока был выбран другой вид, могла смениться категория
    changeCategory(form.state.values.categoryId);
  };
  const values = useStore(form.store, (state) => state.values);
  const name = displayName(values, panelLocale);
  const changed = JSON.stringify(values) !== JSON.stringify(initialValues);
  const confirmLeave = useLeaveGuard(changed);

  const controller = useTabbedForm({
    form,
    // «Информация» есть только у существующего продукта
    tabs: FORM_TABS.filter(
      (item) => (item !== "info" || product) && (TAB_TYPE[item] === undefined || TAB_TYPE[item] === values.type),
    ),
    tabLabels: {
      ...dictionary.tabs,
      labels: common.pages.labels,
      attributes: common.pages.attributes,
      modifiers: common.pages.modifiers,
    },
    initialTab: "main",
    warnings: getTabWarnings(values),
    fieldTab: FIELD_TAB,
    fieldLabels: getFieldLabels(panelLocale),
    serverErrors: toServerFieldErrors,
    errorMessages: dictionary.errors,
    savedMessage: fillText(product ? common.saved : dictionary.created[values.type], { name: quote(name) }),
    save: (formValues: ProductFormValues) => {
      const input = toProductInput(formValues, getAvailable(formValues.categoryId));
      return product
        ? updateProduct.mutateAsync({ id: product.id, input: { ...input, type: undefined } })
        : createProduct.mutateAsync(input);
    },
    onSaved: (saved) => {
      // Сервер убирает лишние пробелы: форма показывает сохранённое
      form.reset(toFormValues(saved, defaults, attributes));
      onSaved(saved);
    },
  });

  const category = categories.find((option) => option.id === values.categoryId);
  const isHiddenByCategory = !!category && isHiddenByParent(values, { isEnabled: isCategoryVisible(category) });
  const available = getAvailable(values.categoryId);

  // Заполненное не стираем: вернут прежнюю категорию, вернутся и атрибуты
  const lostAttributes = attributes.filter(
    (attribute) =>
      !available.includes(attribute) && values.attributes[attribute.id] && isAttributeFilled(values.attributes[attribute.id]),
  );
  useChangeToast(
    "product-category",
    lostAttributes.length > 0
      ? fillText(dictionary.lostAttributes, { names: lostAttributes.map((attribute) => displayName(attribute, panelLocale)).join(", ") })
      : undefined,
  );

  return (
    <TabbedForm
      controller={controller}
      title={name}
      subtitle={[
        category ? categoryPathLabel(category, panelLocale) : dictionary.noCategory,
        priceLabel({ price: toPrice(values.price), unit: values.unit }, panelLocale, currency),
      ].join(", ")}
      media={
        <ProductThumb
          product={{ mediaType: values.mediaType, emoji: values.emoji, picture: values.pictures[0] ?? null }}
          size="md"
        />
      }
      submitLabel={product ? common.save : common.create}
      onCancel={() => confirmLeave(onCancel)}
      panels={{
        main: (
          <MainTab
            form={form}
            locale={locale}
            onLocaleChange={setLocale}
            enabledLocales={enabledLocales}
            onCategoryChange={changeCategory}
            onTypeChange={product ? undefined : changeType}
          />
        ),
        appearance: <AppearanceTab form={form} renderMediaGallery={renderMediaGallery} />,
        labels: <LabelsTab form={form} />,
        attributes: <AttributesTab form={form} attributes={available} onChange={changeAttribute} />,
        price: <PriceTab form={form} attributes={available} />,
        components: <ComponentsTab form={form} options={options.components} />,
        modifiers: <ModifiersTab form={form} options={options.modifiers} components={options.components} />,
        bundle: <BundleTab form={form} locale={locale} onLocaleChange={setLocale} defaultLocale={defaultLocale} />,
        recommendations: <RecommendationsTab form={form} productId={product?.id} />,
        visibility: (
          <>
            <VisibilitySettings
              form={form}
              idPrefix="product"
              labels={dictionary.statuses}
              note={isHiddenByCategory ? dictionary.hiddenByCategory : undefined}
              activeLabel={dictionary.inStock}
              activeHint={dictionary.inStockHint}
            />
            <HoursFields form={form} />
          </>
        ),
        info: product && (
          <RecordInfo
            record={product}
            rows={[
              { label: dictionary.type, value: formatText(dictionary.types[product.type], TEXT_CASE.label) },
              { label: dictionary.category, value: categoryPathLabel(product.category, panelLocale) },
              { label: dictionary.price, value: formatText(priceLabel(product, panelLocale, currency), TEXT_CASE.label) },
              product.type === "BUNDLE"
                ? { label: dictionary.groupsTotal, value: product.bundleGroups.length }
                : { label: dictionary.variantsTotal, value: product.variants.length },
              ...(product.type === "SIMPLE" ? [{ label: dictionary.bundles, value: usageLabel(product.bundles, panelLocale) }] : []),
              { label: common.pages.promotions, value: usageLabel(product.promotions, panelLocale) },
            ]}
          />
        ),
      }}
    />
  );
};
