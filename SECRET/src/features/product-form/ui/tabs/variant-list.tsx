import { useStore } from "@tanstack/react-form";
import type { AttributeOption } from "@/entities/attribute";
import { productDictionary } from "@/entities/product";
import { TEXT_CASE } from "@/shared/config/text-case";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText, formatText } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { Field } from "@/shared/ui/form/field";
import { ColorDot } from "@/shared/ui/primitives/color-dot";
import type { ProductForm } from "../../model/use-product-form";
import { getSelectableAttributes, groupVariants, toVariantKey } from "../../model/variants";
import { PicturePicker } from "./picture-picker";
import { VariantRow } from "./variant-row";
import "./variant-list.css";

type VariantListProps = {
  form: ProductForm;
  // Атрибуты выбранной категории
  attributes: AttributeOption[];
};

// Все сочетания значений, которые выбирает покупатель. Собраны по цвету: фото у цвета общее для всех размеров
export const VariantList = ({ form, attributes }: VariantListProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(productDictionary);
  const { variants, pictures, price, attributes: values } = useStore(form.store, (state) => state.values);

  if (variants.length === 0) return null;

  const groups = groupVariants(getSelectableAttributes(attributes, values), variants, locale);

  return (
    <Field
      label={fillText(dictionary.variantsCount, { count: variants.length })}
      hint={pictures.length > 0 ? dictionary.variantsHint : dictionary.variantsPictureHint}
    >
      <div className="grouped-list">
        {groups.map(({ value, rows }) => {
          const setPicture = (pictureId: string | null) => {
            const indexes = new Set(rows.map(({ index }) => index));
            form.setFieldValue("variants", (current) =>
              current.map((variant, index) => (indexes.has(index) ? { ...variant, pictureId } : variant)),
            );
          };

          const title = (
            <>
              {pictures.length > 0 && (
                <PicturePicker pictures={pictures} value={rows[0]?.variant.pictureId ?? null} onChange={setPicture} />
              )}
              {value.color && <ColorDot color={value.color} />}
              {displayName(value, locale)}
            </>
          );

          // Атрибут один: заголовок группы и есть её единственная строка
          const hasHead = rows.some(({ name }) => name !== "");

          return (
            <div key={value.id} className="grouped-list-group">
              {hasHead && <div className="grouped-list-title is-head">{title}</div>}
              {rows.map(({ index, variant, name }) => (
                <VariantRow
                  key={toVariantKey(variant.valueIds)}
                  form={form}
                  variant={variant}
                  index={index}
                  title={hasHead ? formatText(name, TEXT_CASE.name) : title}
                  productPrice={price}
                />
              ))}
            </div>
          );
        })}
      </div>
    </Field>
  );
};
