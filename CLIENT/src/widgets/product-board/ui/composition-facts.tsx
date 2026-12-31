import { toActualComponents, type Composition, type CompositionChoice } from "@/entities/product";
import { formatNumber, formatText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { Facts } from "@/shared/ui/primitives/facts";

type CompositionFactsProps = {
  // Чей состав, если в наборе их несколько
  name?: string;
  composition: Composition;
  choice: CompositionChoice;
};

// Состав с учётом выбора
export const CompositionFacts = ({ name, composition, choice }: CompositionFactsProps) => {
  const { locale, dictionary } = useLocale();
  const components = toActualComponents(composition, choice);

  if (components.length === 0) return null;

  return (
    <div className="facts">
      {name && <div>{formatText(name)}</div>}
      <Facts
        facts={components.map(({ id, name: componentName, amount, unit }) => ({
          id,
          name: componentName,
          value: amount === null ? "" : [formatNumber(amount, locale), unit && dictionary.units[unit]].filter(Boolean).join(" "),
        }))}
      />
    </div>
  );
};
