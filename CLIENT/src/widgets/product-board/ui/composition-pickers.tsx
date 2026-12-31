import {
  canSelect,
  findMissing,
  isFull,
  toggleOption,
  type Composition,
  type CompositionChoice,
} from "@/entities/product";
import type { Dictionary } from "@/shared/config/dictionary";
import { fillText } from "@/shared/lib/formatters";
import { useLocale } from "@/shared/providers";
import { OptionRow } from "@/shared/ui/controls/option-row";
import { Picker } from "@/shared/ui/controls/picker";

type CompositionPickersProps = {
  composition: Composition;
  choice: CompositionChoice;
  // Уже нажимали «в корзину», пора показать, что пропущено
  isChecked: boolean;
  onChange: (patch: Partial<CompositionChoice>) => void;
};

const toHint = (
  { isRequired, maxSelect, description }: Composition["modifiers"][number],
  { required, upTo }: Dictionary,
) =>
  [
    isRequired && required,
    maxSelect !== null && maxSelect > 1 && fillText(upTo, { count: String(maxSelect) }),
    description,
  ]
    .filter(Boolean)
    .join(", ");

// Модификаторы и то, что можно убрать. Одинаково для продукта и для каждого продукта набора
export const CompositionPickers = ({ composition, choice, isChecked, onChange }: CompositionPickersProps) => {
  const { dictionary } = useLocale();
  const { optionIds, removedIds } = choice;
  const missing = isChecked ? findMissing(composition, choice) : [];
  const removable = composition.components.filter(({ isRemovable }) => isRemovable);

  return (
    <>
      {composition.modifiers.filter(canSelect).map((modifier) => {
        const isMissing = missing.includes(modifier);
        return (
          <Picker
            key={modifier.id}
            title={modifier.name}
            hint={isMissing ? dictionary.chooseOne : toHint(modifier, dictionary)}
            isMissing={isMissing}
            isList
          >
            {modifier.options.map(({ id, name, component, price, isActive }) => (
              <OptionRow
                key={id}
                name={name}
                media={component}
                price={price}
                isActive={optionIds.includes(id)}
                isDisabled={!isActive || (!optionIds.includes(id) && isFull(modifier, optionIds))}
                onChange={() => onChange({ optionIds: toggleOption(modifier, id, optionIds) })}
              />
            ))}
          </Picker>
        );
      })}
      {removable.length > 0 && (
        <Picker title={dictionary.remove} isList>
          {removable.map(({ id, name, ...media }) => (
            <OptionRow
              key={id}
              name={name}
              media={media}
              isActive={removedIds.includes(id)}
              onChange={() =>
                onChange({
                  removedIds: removedIds.includes(id)
                    ? removedIds.filter((removedId) => removedId !== id)
                    : [...removedIds, id],
                })
              }
            />
          ))}
        </Picker>
      )}
    </>
  );
};
