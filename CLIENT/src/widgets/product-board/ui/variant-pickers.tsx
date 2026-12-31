import { findVariant, isValueInStock, pickVariant, type Product, type ProductChoice } from "@/entities/product";
import { Option } from "@/shared/ui/controls/option";
import { Picker } from "@/shared/ui/controls/picker";
import { Swatch } from "@/shared/ui/controls/swatch";

type VariantPickersProps = {
  product: Product;
  choice: ProductChoice;
  onChange: (patch: Partial<ProductChoice>) => void;
};

// Цвет кружками, остальное капсулами. Что не сочетается с выбранным, бледное и не нажимается
export const VariantPickers = ({ product, choice, onChange }: VariantPickersProps) => {
  const current = findVariant(product, choice);

  return product.variantAttributes.map(({ id, name, values }) => {
    const items = values.map((value) => {
      const picked = pickVariant(product, current, value.id);
      return {
        ...value,
        isActive: current?.valueIds.includes(value.id) ?? false,
        isDisabled: !picked,
        isGone: !isValueInStock(product, value.id),
        onClick: () => onChange({ variantId: picked?.id ?? null }),
      };
    });

    return values.every(({ color }) => color) ? (
      <Picker key={id} title={name} value={items.find(({ isActive }) => isActive)?.name}>
        {items.map(({ id: valueId, color, ...item }) => color && <Swatch key={valueId} color={color} {...item} />)}
      </Picker>
    ) : (
      <Picker key={id} title={name} labels={values.map((value) => value.name)}>
        {items.map(({ id: valueId, name: label, isActive, isDisabled, isGone, onClick }) => (
          <Option key={valueId} isActive={isActive} isDisabled={isDisabled} isGone={isGone} onClick={onClick}>
            {label}
          </Option>
        ))}
      </Picker>
    );
  });
};
