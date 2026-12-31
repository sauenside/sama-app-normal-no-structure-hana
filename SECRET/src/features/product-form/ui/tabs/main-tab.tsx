import { CategoryPicker } from "@/entities/category";
import { productDictionary, productTypeSchema, type ProductType } from "@/entities/product";
import { useDefaultLocale } from "@/entities/settings";
import type { Locale } from "@/shared/config/locale";
import { useDictionary } from "@/shared/i18n";
import { Input } from "@/shared/ui/controls/input";
import { Segmented } from "@/shared/ui/controls/segmented";
import { Field } from "@/shared/ui/form/field";
import { LocalizedFields } from "@/shared/ui/form/localized-fields";
import { SlugField, followName } from "@/shared/ui/form/slug-field";
import type { ProductForm } from "../../model/use-product-form";
import { WaitFields } from "./wait-fields";

type MainTabProps = {
  form: ProductForm;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  enabledLocales: readonly Locale[];
  // Вместе с категорией меняются атрибуты и разновидности
  onCategoryChange: (categoryId: string) => void;
  // Нет у сохранённого продукта: вид выбирают один раз
  onTypeChange?: (type: ProductType) => void;
};

// Название и описание на трёх языках, категория, адрес на сайте, артикул и ожидание
export const MainTab = ({
  form,
  locale,
  onLocaleChange,
  enabledLocales,
  onCategoryChange,
  onTypeChange,
}: MainTabProps) => {
  const defaultLocale = useDefaultLocale();
  const dictionary = useDictionary(productDictionary);
  const typeOptions = productTypeSchema.options.map((value) => ({ value, label: dictionary.types[value] }));

  return (
    <>
      {onTypeChange && (
        <form.Field name="type">
          {(field) => (
            <Field label={dictionary.type} hint={dictionary.typeHint}>
              <Segmented options={typeOptions} value={field.state.value} onChange={onTypeChange} />
            </Field>
          )}
        </form.Field>
      )}
      <LocalizedFields
        form={form}
        idPrefix="product"
        locale={locale}
        onLocaleChange={onLocaleChange}
        enabledLocales={enabledLocales}
        namePlaceholder={productDictionary[locale].namePlaceholder}
        descriptionPlaceholder={dictionary.descriptionPlaceholder}
        onNameChange={followName(form, "name", defaultLocale)}
      />
      <form.Field name="categoryId">
        {(field) => (
          <Field label={dictionary.category}>
            <CategoryPicker
              value={field.state.value}
              onChange={onCategoryChange}
              invalid={field.state.meta.errors.length > 0}
            />
          </Field>
        )}
      </form.Field>
      <SlugField
        form={form}
        idPrefix="product"
        placeholder="kapuchino"
        hint={dictionary.slugHint}
      />
      <form.Field name="sku">
        {(field) => (
          <Field label={dictionary.sku} htmlFor="product-sku" hint={dictionary.skuHint}>
            <Input
              id="product-sku"
              value={field.state.value}
              placeholder="CF-001"
              textCase="none"
              spellCheck={false}
              autoComplete="off"
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(event.target.value)}
            />
          </Field>
        )}
      </form.Field>
      <WaitFields form={form} />
    </>
  );
};
