import {
  ProductCell,
  ProductMenu,
  productDictionary,
  productRefSchema,
  type ProductListItem,
} from "@/entities/product";
import { LOCALES, type Locale } from "@/shared/config/locale";
import { useCurrency, useDictionary, useLocale } from "@/shared/i18n";
import { formatMoney } from "@/shared/lib/formatters";
import { localizedKey, pickLocalized } from "@/shared/lib/localized";
import { Input } from "@/shared/ui/controls/input";
import { EditableLine, EditableLines, EditableListRow } from "@/shared/ui/form/editable-list";
import { Dropdown } from "@/shared/ui/overlays/dropdown";
import { getBundleRefusal, hasChoice } from "../../model/bundle";
import type { BundleGroupFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

type BundleGroupRowProps = {
  form: ProductForm;
  group: BundleGroupFormValues;
  index: number;
  isLast: boolean;
  locale: Locale;
  defaultLocale: Locale;
};

const toDigits = (text: string) => text.replace(/\D/g, "");

// Одно место в наборе: сам продукт, а если их несколько, то название выбора и продукты с доплатой
export const BundleGroupRow = ({ form, group, index, isLast, locale, defaultLocale }: BundleGroupRowProps) => {
  const panelLocale = useLocale();
  const currency = useCurrency();
  const dictionary = useDictionary(productDictionary);
  const { options } = group;
  const isChoice = hasChoice(group);
  const isOnly = (productId: string) => !isChoice && options[0]?.product.id === productId;

  const removeOption = (productId: string) =>
    form.setFieldValue(`bundleGroups[${index}].options`, (current) =>
      current.filter(({ product }) => product.id !== productId),
    );

  const toggleOption = (product: ProductListItem) => {
    if (options.some((option) => option.product.id === product.id)) removeOption(product.id);
    else form.pushFieldValue(`bundleGroups[${index}].options`, { product: productRefSchema.parse(product), price: "" });
  };

  return (
    <EditableListRow
      field={
        isChoice
          ? // Поля всех языков смонтированы, виден выбранный: иначе ошибка поля другого языка терялась бы
            LOCALES.map((value) => (
              <form.Field key={value} name={`bundleGroups[${index}].${localizedKey("name", value)}`}>
                {(field) => (
                  <Input
                    hidden={value !== locale}
                    value={field.state.value}
                    // Перевода нет: покупатель увидит название на другом языке
                    placeholder={pickLocalized(group, "name", defaultLocale) ?? dictionary.bundle.groupPlaceholder}
                    invalid={field.state.meta.errors.length > 0}
                    onChange={(event) => field.handleChange(event.target.value)}
                  />
                )}
              </form.Field>
            ))
          : options.map(({ product }) => <ProductCell key={product.id} product={product} />)
      }
      valueField={
        <form.Field name={`bundleGroups[${index}].quantity`}>
          {(field) => (
            <Input
              inputMode="numeric"
              value={field.state.value}
              placeholder="1"
              autoComplete="off"
              invalid={field.state.meta.errors.length > 0}
              onChange={(event) => field.handleChange(toDigits(event.target.value))}
            />
          )}
        </form.Field>
      }
      extraField={
        isChoice && (
          <EditableLines>
            {options.map(({ product }, optionIndex) => (
              <EditableLine
                key={product.id}
                field={<ProductCell product={product} />}
                valueField={
                  <form.Field name={`bundleGroups[${index}].options[${optionIndex}].price`}>
                    {(field) => (
                      <Input
                        compact
                        inputMode="numeric"
                        value={field.state.value}
                        placeholder={formatMoney(0, currency)}
                        autoComplete="off"
                        invalid={field.state.meta.errors.length > 0}
                        onChange={(event) => field.handleChange(toDigits(event.target.value))}
                      />
                    )}
                  </form.Field>
                }
                onRemove={() => removeOption(product.id)}
              />
            ))}
          </EditableLines>
        )
      }
      order={{
        isFirst: index === 0,
        isLast,
        onMoveUp: () => form.swapFieldValues("bundleGroups", index, index - 1),
        onMoveDown: () => form.swapFieldValues("bundleGroups", index, index + 1),
      }}
      onRemove={() => form.removeFieldValue("bundleGroups", index)}
    >
      <Dropdown label={isChoice ? dictionary.bundle.changeChoice : dictionary.bundle.addChoice} variant="compact">
        {() => (
          <ProductMenu
            selectedIds={options.map(({ product }) => product.id)}
            getRefusal={(product) => (isOnly(product.id) ? dictionary.bundle.alreadyHere : getBundleRefusal(product, panelLocale))}
            onToggle={toggleOption}
          />
        )}
      </Dropdown>
    </EditableListRow>
  );
};
