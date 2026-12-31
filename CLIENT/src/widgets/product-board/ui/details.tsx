import { toAllergens, toBundled, type Product, type ProductChoice } from "@/entities/product";
import type { Dictionary } from "@/shared/config/dictionary";
import type { Locale } from "@/shared/config/locale";
import { formatNumber, formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { Collapse } from "@/shared/ui/controls/collapse";
import { Facts } from "@/shared/ui/primitives/facts";
import { Prose } from "@/shared/ui/primitives/prose";
import { CompositionFacts } from "./composition-facts";
import "./details.css";

type DetailsProps = { product: Product; choice: ProductChoice };

const toValue = (
  { values, number, boolean, unit }: Product["attributes"][number],
  locale: Locale,
  { yes, no }: Dictionary,
) => {
  if (boolean !== null) return boolean ? yes : no;
  if (number !== null) return [formatNumber(number, locale), unit].filter(Boolean).join(" ");
  return values.map(({ name }) => name).join(", ");
};

// Описание, состав, аллергены и характеристики под кнопкой. Пустые не показываем
export const Details = ({ product, choice }: DetailsProps) => {
  const { locale, dictionary } = useLocale();
  const { description, components, attributes } = product;

  const bundled = toBundled(product, choice);
  const allergens = toAllergens(product, choice);
  const hasComposition =
    components.length > 0 || bundled.some(({ option }) => option.product.components.length > 0);

  return (
    <div className="details">
      {description && (
        <Collapse title={dictionary.description} isOpenAtStart>
          <Prose>{description}</Prose>
        </Collapse>
      )}
      {hasComposition && (
        <Collapse title={dictionary.composition}>
          <div className="details-parts">
            <CompositionFacts composition={product} choice={choice} />
            {bundled.map(({ group, option, choice: selected }) => (
              <CompositionFacts
                key={group.id}
                name={option.product.name}
                composition={option.product}
                choice={selected}
              />
            ))}
          </div>
        </Collapse>
      )}
      {allergens.length > 0 && (
        <Collapse title={dictionary.allergens}>
          <Prose>{allergens.join(", ")}</Prose>
        </Collapse>
      )}
      {attributes.length > 0 && (
        <Collapse title={dictionary.attributes}>
          <Facts
            facts={attributes.map((attribute) => ({
              id: attribute.id,
              name: attribute.name,
              value: formatText(toValue(attribute, locale, dictionary)),
            }))}
          />
        </Collapse>
      )}
    </div>
  );
};
