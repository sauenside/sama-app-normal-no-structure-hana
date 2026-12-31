import { ProductThumb, productDictionary, type ProductListItem } from "@/entities/product";
import { useDictionary, useLocale } from "@/shared/i18n";
import { countLabel, fillText } from "@/shared/lib/formatters";
import { displayName } from "@/shared/lib/localized";
import { TextCell } from "@/shared/ui/primitives/text-cell";

export const NameCell = ({ product }: { product: ProductListItem }) => {
  const locale = useLocale();
  const dictionary = useDictionary(productDictionary);
  const { type, sku, variantsCount } = product;
  const details = [
    type === "BUNDLE" && dictionary.types.BUNDLE,
    sku && fillText(dictionary.skuNote, { sku }),
    variantsCount > 0 && countLabel(variantsCount, dictionary.variantNouns, locale),
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <TextCell strong hint={details} media={<ProductThumb product={product} />}>
      {displayName(product, locale)}
    </TextCell>
  );
};
