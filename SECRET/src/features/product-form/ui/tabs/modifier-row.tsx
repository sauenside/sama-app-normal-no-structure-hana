import { ComponentMenu, type ComponentOption } from "@/entities/component";
import { selectionLabel, type ModifierChoice } from "@/entities/modifier";
import { productDictionary } from "@/entities/product";
import { commonDictionary } from "@/shared/config/dictionary";
import { useDictionary, useLocale } from "@/shared/i18n";
import { fillText } from "@/shared/lib/formatters";
import { displayName, nameWithNote } from "@/shared/lib/localized";
import { EditableListRow } from "@/shared/ui/form/editable-list";
import { Dropdown, MenuItem, MenuSeparator } from "@/shared/ui/overlays/dropdown";
import { TextCell } from "@/shared/ui/primitives/text-cell";
import type { ModifierFormValues } from "../../model/product-form.schema";
import type { ProductForm } from "../../model/use-product-form";

type ModifierRowProps = {
  form: ProductForm;
  row: ModifierFormValues;
  modifier: ModifierChoice;
  // Состав продукта: заменить можно только его
  components: ComponentOption[];
  index: number;
  isLast: boolean;
};

// Один модификатор и компонент состава, который заменяет выбор покупателя
export const ModifierRow = ({ form, row, modifier, components, index, isLast }: ModifierRowProps) => {
  const locale = useLocale();
  const dictionary = useDictionary(productDictionary);
  const common = useDictionary(commonDictionary);
  // Правило и варианты: «до 1: 300 мл, 400 мл»
  const details = [
    !modifier.isEnabled && common.display.hidden,
    `${selectionLabel(modifier, locale)}: ${modifier.options.map((option) => displayName(option, locale)).join(", ")}`,
  ]
    .filter(Boolean)
    .join(", ");
  const replaced = components.find(({ id }) => id === row.replacedComponentId);

  return (
    <EditableListRow
      field={
        <TextCell strong hint={details}>
          {nameWithNote(modifier, locale)}
        </TextCell>
      }
      order={{
        isFirst: index === 0,
        isLast,
        onMoveUp: () => form.swapFieldValues("modifiers", index, index - 1),
        onMoveDown: () => form.swapFieldValues("modifiers", index, index + 1),
      }}
      onRemove={() => form.removeFieldValue("modifiers", index)}
    >
      {components.length > 0 && (
        <Dropdown
          label={
            replaced
              ? fillText(dictionary.modifiers.replaces, { name: displayName(replaced, locale) })
              : dictionary.modifiers.replacesNothing
          }
          variant="block"
        >
          {(close) => {
            const select = (componentId: string | null) => {
              form.setFieldValue(`modifiers[${index}].replacedComponentId`, componentId);
              close();
            };

            return (
              <ComponentMenu
                options={components}
                value={row.replacedComponentId}
                before={
                  <>
                    <MenuItem checked={!replaced} onClick={() => select(null)}>
                      {dictionary.modifiers.replacesNothing}
                    </MenuItem>
                    <MenuSeparator />
                  </>
                }
                onSelect={({ id }) => select(id)}
              />
            );
          }}
        </Dropdown>
      )}
    </EditableListRow>
  );
};
