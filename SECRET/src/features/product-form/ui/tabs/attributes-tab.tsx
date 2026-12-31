import { useStore } from "@tanstack/react-form";
import type { AttributeOption } from "@/entities/attribute";
import { productDictionary } from "@/entities/product";
import { useDictionary } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { Hint } from "@/shared/ui/primitives/hint";
import type { AttributeFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";
import { AttributeField } from "./attribute-field";

type AttributesTabProps = {
  form: ProductForm;
  // Атрибуты выбранной категории
  attributes: AttributeOption[];
  onChange: (attribute: AttributeOption, patch: Partial<AttributeFormValues>) => void;
};

// Характеристики продукта. Из значений на выбор покупателя собираются разновидности, они во вкладке «Цена»
export const AttributesTab = ({ form, attributes, onChange }: AttributesTabProps) => {
  const dictionary = useDictionary(productDictionary);
  const hasCategory = useStore(form.store, (state) => state.values.categoryId !== "");
  const variantsCount = useStore(form.store, (state) => state.values.variants.length);

  if (attributes.length === 0) {
    return (
      <Hint>
        {hasCategory
          ? dictionary.attributes.empty
          : dictionary.attributes.noCategory}
      </Hint>
    );
  }

  return (
    <>
      <Hint>
        {dictionary.attributes.hint}
      </Hint>
      {attributes.map((attribute) => (
        <AttributeField key={attribute.id} form={form} attribute={attribute} onChange={onChange} />
      ))}
      {variantsCount > 0 && <Hint>{fillText(dictionary.attributes.variants, { count: variantsCount })}</Hint>}
    </>
  );
};
