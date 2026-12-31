import { toBundled, toDefaultComposition, type BundleChoice, type Product, type ProductChoice } from "@/entities/product";
import { formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { OptionRow } from "@/shared/ui/controls/option-row";
import { Picker } from "@/shared/ui/controls/picker";
import { Hint } from "@/shared/ui/primitives/hint";
import { Thumb } from "@/shared/ui/primitives/thumb";
import { CompositionPickers } from "./composition-pickers";
import "./bundle-pickers.css";

type BundlePickersProps = {
  product: Product;
  choice: ProductChoice;
  isChecked: boolean;
  onChange: (patch: Partial<ProductChoice>) => void;
};

export const BundlePickers = ({ product, choice, isChecked, onChange }: BundlePickersProps) => {
  const { dictionary } = useLocale();

  const changeGroup = (groupId: string, patch: Partial<BundleChoice>) =>
    onChange({ bundle: choice.bundle.map((item) => (item.groupId === groupId ? { ...item, ...patch } : item)) });

  return toBundled(product, choice).map(({ group, option, choice: selected }) => (
    <div key={group.id} className="bundle-item">
      <div className="bundle-item-head">
        <Thumb media={option.product} size="md" alt={option.product.name} />
        <div className="bundle-item-name">{formatText(option.product.name)}</div>
        {group.quantity > 1 && <Hint>{`${group.quantity} ${dictionary.units.PIECE}`}</Hint>}
      </div>
      {group.options.length > 1 && (
        <Picker title={group.name ?? dictionary.chooseOne} isList>
          {group.options.map(({ price, product: bundled }) => (
            <OptionRow
              key={bundled.id}
              name={bundled.name}
              media={bundled}
              price={price}
              isActive={bundled.id === option.product.id}
              isDisabled={!bundled.isActive}
              onChange={() => changeGroup(group.id, { productId: bundled.id, ...toDefaultComposition(bundled) })}
            />
          ))}
        </Picker>
      )}
      <CompositionPickers
        composition={option.product}
        choice={selected}
        isChecked={isChecked}
        onChange={(patch) => changeGroup(group.id, patch)}
      />
    </div>
  ));
};
