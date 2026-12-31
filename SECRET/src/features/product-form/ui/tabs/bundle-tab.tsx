import { useStore } from "@tanstack/react-form";
import { ProductMenu, productDictionary, productRefSchema } from "@/entities/product";
import type { Locale } from "@/shared/config/locale";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useCurrency, useDictionary, useLocale } from "@/shared/i18n";
import { formatText } from "@/shared/lib/formatters";
import { EditableList } from "@/shared/ui/form/editable-list";
import { Field } from "@/shared/ui/form/field";
import { LocaleSwitch } from "@/shared/ui/form/locale-switch";
import { Dropdown } from "@/shared/ui/overlays/dropdown";
import { Hint } from "@/shared/ui/primitives/hint";
import { bundleSavingsLabel, createBundleGroup, getBundleRefusal, hasChoice } from "../../model/bundle";
import type { ProductForm } from "../../model/use-product-form";
import { BundleGroupRow } from "./bundle-group-row";

type BundleTabProps = {
  form: ProductForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  // Язык названия, которое подсказываем, пока нет перевода
  defaultLocale: Locale;
};

// Что входит в набор: каждая строка — одно место, на нём один продукт или несколько на выбор
export const BundleTab = ({ form, locale, onLocaleChange, defaultLocale }: BundleTabProps) => {
  const panelLocale = useLocale();
  const currency = useCurrency();
  const dictionary = useDictionary(productDictionary);
  const { price, bundleGroups } = useStore(form.store, (state) => state.values);
  const savings = bundleSavingsLabel({ price, bundleGroups }, panelLocale, currency);

  return (
    <>
      <form.Field name="bundleGroups">
        {(field) => (
          <Field
            label={dictionary.bundle.add}
            hint={dictionary.bundle.hint}
          >
            <Dropdown label={dictionary.bundle.choose} variant="block" invalid={field.state.meta.errors.length > 0}>
              {(close) => (
                <ProductMenu
                  selectedIds={[]}
                  getRefusal={(product) => getBundleRefusal(product, panelLocale)}
                  onToggle={(product) => {
                    form.pushFieldValue("bundleGroups", createBundleGroup(productRefSchema.parse(product)));
                    close();
                  }}
                />
              )}
            </Dropdown>
          </Field>
        )}
      </form.Field>

      {bundleGroups.length > 0 && (
        <EditableList
          title={
            <>
              {formatText(dictionary.tabs.bundle, TEXT_CASE.label)}
              {bundleGroups.some(hasChoice) && (
                <LocaleSwitch
                  locale={locale}
                  onLocaleChange={onLocaleChange}
                  align="start"
                />
              )}
            </>
          }
          valueTitle={formatText(dictionary.bundle.amount, TEXT_CASE.label)}
        >
          {bundleGroups.map((group, index) => (
            <BundleGroupRow
              key={group.key}
              form={form}
              group={group}
              index={index}
              isLast={index === bundleGroups.length - 1}
              locale={locale}
              defaultLocale={defaultLocale}
            />
          ))}
        </EditableList>
      )}

      {savings && <Hint>{savings}</Hint>}
    </>
  );
};
